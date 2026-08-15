/**
 * GIFTING COMPONENTS — Bleu Amoure
 * Central re-export. Import everything from '~/components/gifting'.
 *
 * Usage:
 *   import {CuratedBoxCard, BoxDetailDrawer, GiftBuilderProvider} from '~/components/gifting';
 */

// Context + state
export {GiftBuilderProvider, useGiftBuilder} from './GiftBuilderContext';
export type {GiftBuilderState} from './GiftBuilderContext';

// Shared UI
export {BuilderProgressBar} from './BuilderProgressBar';

// Curated boxes
export {CuratedBoxCard} from './CuratedBoxCard';
export {BoxDetailDrawer} from './BoxDetailDrawer';

// Builder steps
export {BuilderProductCard} from './BuilderProductCard';
export {BuilderStep1Occasion} from './BuilderStep1Ocassion';
export {BuilderStep2Products} from './BuilderStep2Products';
export {BuilderStep3Packaging} from './BuilderStep3Packaging';
export {BuilderStep4Message} from "./BuilderStep4Message";
export {BuilderStep5Review} from './BuilderStep5Review';