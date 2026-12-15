import React, { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { ClipboardPaste, CornerLeftUp, Folder, Loader2, Scissors, Search, Trash2, Upload, X } from 'lucide-react';
import { FileObject } from '@/api/server/files/loadDirectory';
import { bytesToString } from '@/lib/formatters';
import { formatDate, formatDistanceToNow } from '@/lib/date';
import { DRAG_TYPE, isExternalDrag, isInternalDrag, useIde } from '@/components/server/files/ide/context';
import { FileIcon } from '@/components/server/files/ide/FileList';
import { dirname, joinPath } from '@/components/server/files/ide/paths';

// Hydra: Listenansicht des Dateimanagers (wie der klassische Dateibrowser).
// Ordner und Dateien stehen gemeinsam in einer Tabelle; mit STRG/⌘ oder der
// Checkbox werden mehrere Einträge ausgewählt, mit Shift ein ganzer Bereich.
// Alle Aktionen (Kontextmenü, Papierkorb, Uploads, Rechte) kommen aus dem
// gemeinsamen IDE-Kontext.

export default () => {
    const { t } = useTranslation('client/files');
    const ide = useIde();
    const [filter, setFilter] = useState('');
    const [dropping, setDropping] = useState(false);
    const [dropTarget, setDropTarget] = useState<string | null>(null);
    const anchor = useRef<string | null>(null);
    const listing = ide.listings[ide.directory];
    const error = ide.failed[ide.directory];
    const writable = ide.canWriteIn(ide.directory);

    // Ordner zuerst, danach Dateien, jeweils natürlich sortiert.
    const entries = useMemo(
        () =>
            (listing || [])
                .filter((entry) => entry.name.toLowerCase().includes(filter.trim().toLowerCase()))
                .sort((a, b) =>
                    a.isFile === b.isFile
                        ? a.name.localeCompare(b.name, undefined, { numeric: true })
                        : a.isFile
                        ? 1
                        : -1
                ),
        [listing, filter]
    );
    const paths = entries.map((entry) => joinPath(ide.directory, entry.name));
    const selected = ide.selection.filter((path) => paths.includes(path));
    const allSelected = paths.length > 0 && selected.length === paths.length;

    const toggle = (path: string) => {
        ide.setSelection(
            ide.selection.includes(path) ? ide.selection.filter((p) => p !== path) : [...ide.selection, path]
        );
        anchor.current = path;
    };

    const open = (entry: FileObject, path: string) => {
        if (!entry.isFile) {
            ide.openDirectory(path);
        } else if (ide.can.read) {
            ide.openFile(path, entry);
        }
    };

    const onRowClick = (event: React.MouseEvent, entry: FileObject, path: string) => {
        if (event.ctrlKey || event.metaKey) {
            toggle(path);
            return;
        }
        if (event.shiftKey && anchor.current && paths.includes(anchor.current)) {
            const [from, to] = [paths.indexOf(anchor.current), paths.indexOf(path)].sort((a, b) => a - b);
            ide.setSelection(paths.slice(from, to + 1));
            return;
        }
        anchor.current = path;
        ide.setSelection([path]);
        open(entry, path);
    };

    const onKeyDown = (event: React.KeyboardEvent) => {
        const mod = event.ctrlKey || event.metaKey;
        if (event.target instanceof HTMLInputElement) return;
        if (mod && event.key.toLowerCase() === 'a') {
            event.preventDefault();
            ide.setSelection(paths);
        } else if (event.key === 'Delete' && selected.length > 0 && ide.can.delete && writable) {
            event.preventDefault();
            ide.remove(selected);
        } else if (event.key === 'F2' && selected.length === 1 && ide.can.update && writable) {
            event.preventDefault();
            ide.rename(selected[0]);
        } else if (mod && event.key.toLowerCase() === 'x' && selected.length > 0 && ide.can.update && writable) {
            event.preventDefault();
            ide.setCut(selected);
        } else if (mod && event.key.toLowerCase() === 'v' && ide.cut.length > 0 && writable) {
            event.preventDefault();
            ide.move(ide.cut, ide.directory);
        } else if (event.key === 'Enter' && selected.length === 1) {
            const index = paths.indexOf(selected[0]);
            if (entries[index]) open(entries[index], paths[index]);
        } else if (event.key === 'Backspace' && ide.directory !== '/') {
            event.preventDefault();
            ide.openDirectory(dirname(ide.directory));
        } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            const current = paths.indexOf(selected[selected.length - 1] ?? '');
            const next = Math.max(0, Math.min(paths.length - 1, current + (event.key === 'ArrowDown' ? 1 : -1)));
            if (paths[next]) {
                ide.setSelection([paths[next]]);
                anchor.current = paths[next];
                document.getElementById(`hydra-row-${paths[next]}`)?.scrollIntoView({ block: 'nearest' });
            }
        }
    };

    // Interne Einträge auf einen Ordner ziehen verschiebt sie dorthin,
    // Dateien vom Rechner werden in den Ordner hochgeladen.
    const folderDrop = (path: string) => ({
        onDragOver: (event: React.DragEvent) => {
            if (!ide.canWriteIn(path) || (!isExternalDrag(event) && !isInternalDrag(event))) return;
            event.preventDefault();
            event.stopPropagation();
            event.dataTransfer.dropEffect = isInternalDrag(event) ? 'move' : 'copy';
            setDropTarget(path);
        },
        onDragLeave: () => setDropTarget((current) => (current === path ? null : current)),
        onDrop: (event: React.DragEvent) => {
            setDropTarget(null);
            setDropping(false);
            if (!ide.canWriteIn(path)) return;
            event.preventDefault();
            event.stopPropagation();
            if (isInternalDrag(event)) {
                const dragged: string[] = JSON.parse(event.dataTransfer.getData(DRAG_TYPE) || '[]');
                // Einen Ordner nicht in sich selbst verschieben.
                const valid = dragged.filter((p) => p !== path && !path.startsWith(`${p}/`));
                if (valid.length > 0) ide.move(valid, path);
            } else if (isExternalDrag(event)) {
                ide.uploadTo(path, event.dataTransfer);
            }
        },
    });

    return (
        <div
            className={classNames('flex h-full flex-col', dropping && 'ring-2 ring-inset ring-primary-400')}
            onDragOver={(event) => {
                if (!writable || (!isExternalDrag(event) && !isInternalDrag(event))) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = isInternalDrag(event) ? 'move' : 'copy';
                setDropping(true);
            }}
            onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) setDropping(false);
            }}
            onDrop={(event) => {
                setDropping(false);
                if (!writable) return;
                event.preventDefault();
                event.stopPropagation();
                if (isInternalDrag(event)) {
                    ide.move(JSON.parse(event.dataTransfer.getData(DRAG_TYPE) || '[]'), ide.directory);
                } else if (isExternalDrag(event)) {
                    ide.uploadTo(ide.directory, event.dataTransfer);
                }
            }}
        >
            <div className={'flex flex-wrap items-center gap-2 border-b border-gray-700 p-2'}>
                <div className={'relative min-w-[12rem] flex-1'}>
                    <Search className={'absolute left-2 top-2 h-3.5 w-3.5 text-gray-400'} />
                    <input
                        type={'search'}
                        value={filter}
                        onChange={(event) => setFilter(event.currentTarget.value)}
                        placeholder={t('table.filter')}
                        className={
                            'w-full rounded border border-gray-600 bg-gray-700 py-1 pl-7 pr-2 text-xs text-gray-100 outline-none focus:border-primary-400'
                        }
                    />
                </div>
                {selected.length > 0 && (
                    <div className={'flex items-center gap-1.5 text-xs'}>
                        <span className={'text-gray-300'}>{t('table.selected', { count: selected.length })}</span>
                        {ide.can.update && writable && (
                            <button
                                type={'button'}
                                onClick={() => ide.setCut(selected)}
                                className={
                                    'flex items-center gap-1 rounded border border-gray-600 px-2 py-1 text-gray-200 hover:bg-gray-700'
                                }
                            >
                                <Scissors className={'h-3.5 w-3.5'} />
                                <span className={'hidden sm:inline'}>{t('table.cut')}</span>
                            </button>
                        )}
                        {ide.can.delete && writable && (
                            <button
                                type={'button'}
                                onClick={() => ide.remove(selected)}
                                className={
                                    'flex items-center gap-1 rounded border border-red-500/60 px-2 py-1 text-red-300 hover:bg-red-500/20'
                                }
                            >
                                <Trash2 className={'h-3.5 w-3.5'} />
                                <span className={'hidden sm:inline'}>{t('actions.delete')}</span>
                            </button>
                        )}
                        <button
                            type={'button'}
                            onClick={() => ide.setSelection([])}
                            title={t('table.clear')}
                            aria-label={t('table.clear')}
                            className={'rounded p-1 text-gray-400 hover:bg-gray-700 hover:text-gray-100'}
                        >
                            <X className={'h-3.5 w-3.5'} />
                        </button>
                    </div>
                )}
                {ide.cut.length > 0 && writable && ide.can.update && (
                    <button
                        type={'button'}
                        onClick={() => ide.move(ide.cut, ide.directory)}
                        className={
                            'flex items-center gap-1 rounded border border-primary-400/60 bg-primary-500/20 px-2 py-1 text-xs text-primary-100 hover:bg-primary-500/30'
                        }
                    >
                        <ClipboardPaste className={'h-3.5 w-3.5'} />
                        {t('actions.paste', { count: ide.cut.length })}
                    </button>
                )}
            </div>

            <div
                role={'grid'}
                aria-multiselectable
                tabIndex={0}
                onKeyDown={onKeyDown}
                onContextMenu={(event) => ide.showMenu(event, { type: 'background', path: ide.directory })}
                onClick={(event) => {
                    if (event.target === event.currentTarget) ide.setSelection([]);
                }}
                className={'flex-1 overflow-y-auto outline-none'}
            >
                <div
                    role={'row'}
                    className={
                        'sticky top-0 z-10 flex items-center gap-3 border-b border-gray-700 bg-gray-800 px-3 py-1.5 text-2xs uppercase tracking-wide text-gray-500'
                    }
                >
                    <input
                        type={'checkbox'}
                        checked={allSelected}
                        disabled={paths.length === 0}
                        onChange={() => ide.setSelection(allSelected ? [] : paths)}
                        aria-label={t('table.select_all')}
                        className={'h-3.5 w-3.5 shrink-0 cursor-pointer accent-primary-500'}
                    />
                    <span className={'min-w-0 flex-1'}>{t('table.name')}</span>
                    <span className={'hidden w-24 shrink-0 text-right sm:block'}>{t('table.size')}</span>
                    <span className={'hidden w-32 shrink-0 text-right md:block'}>{t('table.modified')}</span>
                </div>

                {ide.directory !== '/' && (
                    <div
                        role={'row'}
                        onClick={() => ide.openDirectory(dirname(ide.directory))}
                        {...folderDrop(dirname(ide.directory))}
                        className={classNames(
                            'flex cursor-pointer select-none items-center gap-3 border-b border-gray-700/50 px-3 py-2 text-sm text-gray-400 hover:bg-gray-700/60',
                            dropTarget === dirname(ide.directory) && 'bg-primary-500/20'
                        )}
                    >
                        <span className={'w-3.5 shrink-0'} />
                        <CornerLeftUp className={'h-4 w-4 shrink-0'} />
                        <span className={'flex-1'}>..</span>
                    </div>
                )}

                {error ? (
                    <p className={'p-4 text-center text-xs text-red-400'}>{error}</p>
                ) : !listing ? (
                    <div className={'flex justify-center p-6'}>
                        <Loader2 className={'h-5 w-5 animate-spin text-gray-400'} />
                    </div>
                ) : entries.length === 0 ? (
                    <div
                        className={
                            'pointer-events-none flex flex-col items-center gap-2 p-6 text-center text-xs text-gray-500'
                        }
                    >
                        <Upload className={'h-6 w-6'} />
                        {filter
                            ? t('table.no_match')
                            : writable && ide.can.create
                            ? t('list.empty_drop')
                            : t('table.empty')}
                    </div>
                ) : (
                    entries.map((entry, index) => {
                        const path = paths[index];
                        const isSelected = ide.selection.includes(path);

                        return (
                            <div
                                key={entry.key}
                                id={`hydra-row-${path}`}
                                role={'row'}
                                aria-selected={isSelected}
                                draggable={ide.can.update && writable}
                                onDragStart={(event) => {
                                    const dragged = isSelected ? selected : [path];
                                    event.dataTransfer.setData(DRAG_TYPE, JSON.stringify(dragged));
                                    event.dataTransfer.effectAllowed = 'move';
                                }}
                                {...(entry.isFile ? {} : folderDrop(path))}
                                onClick={(event) => onRowClick(event, entry, path)}
                                onContextMenu={(event) => {
                                    event.stopPropagation();
                                    // Bei Mehrfachauswahl zeigt das Datei-Menü die Aktionen für alle
                                    // markierten Einträge (auch Ordner).
                                    if (isSelected && selected.length > 1) {
                                        ide.showMenu(event, { type: 'file', path, file: entry });
                                        return;
                                    }
                                    if (!isSelected) ide.setSelection([path]);
                                    ide.showMenu(
                                        event,
                                        entry.isFile ? { type: 'file', path, file: entry } : { type: 'folder', path }
                                    );
                                }}
                                title={`${entry.name}\n${formatDate(entry.modifiedAt)}`}
                                className={classNames(
                                    'flex cursor-pointer select-none items-center gap-3 border-b border-gray-700/50 px-3 py-2 text-sm',
                                    isSelected ? 'bg-primary-500/20 text-gray-50' : 'text-gray-300 hover:bg-gray-700/60',
                                    dropTarget === path && 'ring-2 ring-inset ring-primary-400',
                                    ide.cut.includes(path) && 'opacity-50'
                                )}
                            >
                                <input
                                    type={'checkbox'}
                                    checked={isSelected}
                                    onClick={(event) => event.stopPropagation()}
                                    onChange={() => toggle(path)}
                                    aria-label={entry.name}
                                    className={'h-3.5 w-3.5 shrink-0 cursor-pointer accent-primary-500'}
                                />
                                {entry.isFile ? (
                                    <FileIcon file={entry} className={'h-4 w-4 shrink-0 text-gray-400'} />
                                ) : (
                                    <Folder className={'h-4 w-4 shrink-0 text-primary-400'} />
                                )}
                                <span className={'min-w-0 flex-1 truncate'}>{entry.name}</span>
                                <span className={'hidden w-24 shrink-0 text-right text-xs text-gray-500 sm:block'}>
                                    {entry.isFile ? bytesToString(entry.size, 1) : ''}
                                </span>
                                <span className={'hidden w-32 shrink-0 text-right text-xs text-gray-500 md:block'}>
                                    {formatDistanceToNow(entry.modifiedAt)}
                                </span>
                            </div>
                        );
                    })
                )}
            </div>
            {listing && (
                <p className={'border-t border-gray-700 px-3 py-1 text-2xs text-gray-500'}>
                    {selected.length > 0
                        ? t('table.selected', { count: selected.length })
                        : t('table.count', { count: entries.length })}
                </p>
            )}
        </div>
    );
};
