import {
    ChevronDown,
    ChevronUp,
    Trash2,
} from 'lucide-react';

import {
    Money,
} from '@shopify/hydrogen';

import {
    useMemo,
    useState,
} from 'react';

import type {
    CuratedGiftCartItem,
} from '~/lib/cart/cart.types';
import { CuratedGiftActions } from './CuratedGiftActions';

//   import {
//     CuratedGiftActions,
//   } from './CuratedGiftActions';

interface Props {
    item: CuratedGiftCartItem;

    layout:
    | 'page'
    | 'aside';
}

export function CuratedGiftGroup({
    item,
}: Props) {
    const [
        expanded,
        setExpanded,
    ] = useState(false);

    const totalMoney =
        useMemo(() => {
            return {
                amount:
                    item.lines
                        .reduce(
                            (
                                sum,
                                line,
                            ) =>
                                sum +
                                Number(
                                    line.cost
                                        .totalAmount
                                        .amount,
                                ),
                            0,
                        )
                        .toString(),

                currencyCode:
                    item.lines[0]
                        ?.cost
                        .totalAmount
                        .currencyCode ??
                    'INR',
            };
        }, [item.lines]);

    return (
        <div className="rounded-3xl border border-gold-500/10 bg-navy-950 text-ivory overflow-hidden">
            <div className="p-6">
                <div className="flex gap-5">
                    <img
                        src={
                            item.image ??
                            ''
                        }
                        alt={
                            item.title
                        }
                        className="w-28 h-28 rounded-2xl object-cover"
                    />

                    <div className="flex-1">
                        <p className="text-gold-400 text-xs uppercase tracking-[0.2em]">
                            Curated Gift
                        </p>

                        <h3 className="font-serif text-xl mt-2">
                            {
                                item.title
                            }
                        </h3>

                        {item.note && (
                            <p className="text-sm text-ivory/60 mt-2 italic">
                                "
                                {
                                    item.note
                                }
                                "
                            </p>
                        )}

                        <Money
                            data={totalMoney}
                        />

                        <div className="mt-4 flex items-center justify-between gap-4">
                            <CuratedGiftActions
                                item={item}
                            />
                            <button
                            type="button"
                            onClick={() =>
                                setExpanded(
                                    !expanded,
                                )
                            }
                        >
                            {expanded
                                ? 'Hide contents'
                                : 'View contents'}
                        </button>
                        </div>
                        

                    </div>
                </div>
            </div>

            {expanded && (
                <div className="border-t border-gold-500/10 px-6 py-5 space-y-4 bg-black/20">
                    {item.lines.map(
                        (line) => (
                            <div
                                key={
                                    line.id
                                }
                                className="flex items-center justify-between gap-4"
                            >
                                <div className="flex items-center gap-3">
                                    <img
                                        src={
                                            line
                                                .merchandise
                                                .image
                                                ?.url ??
                                            ''
                                        }
                                        alt={
                                            line
                                                .merchandise
                                                .product
                                                .title
                                        }
                                        className="w-10 h-10 rounded-xl object-cover"
                                    />

                                    <div>
                                        <p className="text-sm">
                                            {
                                                line
                                                    .merchandise
                                                    .product
                                                    .title
                                            }
                                        </p>

                                        <p className="text-xs text-ivory/50">
                                            {
                                                line
                                                    .merchandise
                                                    .title
                                            }
                                        </p>
                                    </div>
                                </div>

                                <Money
                                    data={
                                        line.cost
                                            .totalAmount
                                    }
                                />
                            </div>
                        ),
                    )}
                </div>
            )}
        </div>
    );
}