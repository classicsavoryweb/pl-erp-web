"use client";

import { AuthContext } from '@/context/AuthProvider';
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useContext } from 'react';
import { createPortal } from 'react-dom';

type ActionType = {
    label: string;
    onClick: (data: any) => void;
    permission?: string;
    disabled?: boolean;
};

interface DropdownInterface {
    actions: ActionType[];
    data: any;
    label?: string;
    direct?: boolean;
    containerClassName?: string;
};

const MENU_WIDTH = 115;
const VIEWPORT_GAP = 8;

const ActionDropDown = ({
    actions,
    data,
    label = "Action",
    direct = false,
    containerClassName,
}: DropdownInterface) => {

    const [toggle, setToggle] = useState<boolean>(false);
    const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const { permissions } = useContext(AuthContext);
    const availableActions = actions.filter((action) => {
        if (!action.permission) return true;
        return permissions.includes(action.permission);
    });
    const primaryAction = availableActions[0];
    const isDirect = direct === true;
    const isDisabled = isDirect && (!primaryAction || primaryAction.disabled);

    // Place the menu under the button, right-aligned to it.
    // Flip above if there isn't room below; keep it inside the viewport.
    const updatePosition = useCallback(() => {
        const anchor = dropdownRef.current;
        if (!anchor) return;
        const rect = anchor.getBoundingClientRect();
        const menuHeight = menuRef.current?.offsetHeight ?? 0;

        const openUp = window.innerHeight - rect.bottom < menuHeight && rect.top > menuHeight;
        const top = openUp ? rect.top - menuHeight : rect.bottom;

        let left = rect.right - MENU_WIDTH;
        left = Math.max(VIEWPORT_GAP, Math.min(left, window.innerWidth - MENU_WIDTH - VIEWPORT_GAP));

        setPos({ top, left });
    }, []);

    // Measure once the menu is in the DOM, before the browser paints
    useLayoutEffect(() => {
        if (toggle) updatePosition();
        else setPos(null);
    }, [toggle, updatePosition]);

    // Close on outside click — the menu lives in a portal, so check both refs
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;
            if (dropdownRef.current?.contains(target)) return;
            if (menuRef.current?.contains(target)) return;
            setToggle(false);
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Follow the button when the page or the table wrapper scrolls/resizes; close on Escape
    useEffect(() => {
        if (!toggle) return;
        const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") setToggle(false); };

        window.addEventListener("scroll", updatePosition, true); // capture: catches inner scroll containers
        window.addEventListener("resize", updatePosition);
        document.addEventListener("keydown", handleKey);
        return () => {
            window.removeEventListener("scroll", updatePosition, true);
            window.removeEventListener("resize", updatePosition);
            document.removeEventListener("keydown", handleKey);
        };
    }, [toggle, updatePosition]);

    return (
        <div ref={dropdownRef} className={`${containerClassName ?? "w-[115px]"} relative shrink-0`}>
            <button
                type="button"
                className={`
                    bg-gray-200 w-full py-1 px-2 flex justify-between items-center gap-x-1 dark:bg-neutral-900 dark:text-slate-300 whitespace-nowrap
                    ${isDisabled ? "opacity-50 cursor-not-allowed" : "hover:cursor-pointer"}
                `}
                onClick={() => {
                    if (isDisabled) return;
                    if (isDirect) {
                        primaryAction && primaryAction.onClick(data);
                        return;
                    }
                    setToggle(prev => !prev);
                }}
                disabled={isDisabled}
                aria-haspopup={!isDirect ? "menu" : undefined}
                aria-expanded={!isDirect ? toggle : undefined}
            >
                {label}
                {!isDirect &&
                    <ExpandMoreOutlinedIcon
                        className={`text-gray-500`}
                        style={{ width: '20px', height: '20px' }}
                    />
                }
            </button>

            {(!isDirect && toggle && typeof document !== "undefined") && createPortal(
                <div
                    ref={menuRef}
                    role="menu"
                    style={{
                        position: "fixed",
                        top: pos?.top ?? 0,
                        left: pos?.left ?? 0,
                        width: MENU_WIDTH,
                        visibility: pos ? "visible" : "hidden",
                    }}
                    className="flex flex-col items-start z-50 bg-gray-200 shadow-lg"
                >
                    {availableActions.map((action, idx) => {
                        const actionDisabled = action.disabled === true;

                        return (
                            <button
                                key={idx}
                                type="button"
                                role="menuitem"
                                disabled={actionDisabled}
                                onClick={() => {
                                    if (actionDisabled) return;
                                    action.onClick(data);
                                    setToggle(false);
                                }}
                                className={`
                                    py-1 px-2 border-b-1 border-slate-300 w-full text-left
                                    ${actionDisabled ? "opacity-50 cursor-not-allowed" : "hover:cursor-pointer hover:bg-gray-300"}
                                    dark:bg-neutral-900 dark:text-slate-300 dark:border-neutral-700 dark:hover:text-gray-600
                                `}
                            >
                                {action.label}
                            </button>
                        );
                    })}
                </div>,
                document.body
            )}
        </div>
    );
};

export default ActionDropDown;