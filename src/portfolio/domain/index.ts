// The portfolio's domain: pure, no I/O, no DOM, no framework, and nothing from
// the budget's domain (GLOSSARY-MAP.md). Runs the same on the server and in the
// browser (ADR-0004). `today` always comes in as a parameter.
export { apply, type PortfolioCommand } from "./commands";
export { suggestContribution, validateContribution, type ContributionSuggestion, type ContributionAsset, type ContributionClass } from "./contributions";
export {
  projectPortfolio,
  type AssetTag,
  type AssetView,
  type CorporateActionView,
  type ClassView,
  type DollarView,
  type PayoutView,
  type PortfolioView,
  type TradeView,
} from "./projection";
export { emptyPortfolio, type PortfolioState } from "./state";
export type { RateIndex } from "./rateIndexes";
export { normalizeTicker, type Asset, type AssetToSave } from "./assets";
export { BOND_TYPES, INDEXERS, isPrivateBond, type Bond, type BondKind, type BondType, type Indexer, type PrivateBond, type TreasuryBond } from "./bonds";
export type { BuyToSave, AmountTrade, Trade, TradeKind, TradeToSave, UnitTrade } from "./trades";
export {
  CORPORATE_ACTION_KINDS,
  hasCorporateActions,
  type CorporateAction,
  type CorporateActionKind,
  type CorporateActionStatus,
  type CorporateActionToSave,
  type Ratio,
  type SourceCorporateAction,
} from "./corporateActions";
export { PAYOUT_KINDS, type Payout, type PayoutKind, type PayoutOrigin, type PayoutToSave, type SourcePayout } from "./payouts";
export { tradeAmount } from "./position";
export {
  currencyOf,
  exchangeRate,
  exchangeRateToField,
  exchangeRateToNumber,
  parseExchangeRate,
  type Currency,
  type CurrentExchangeRate,
  type ExchangeRate,
} from "./exchangeRate";
export type { FetchKind, LastFetch, Quote, QuoteToRecord } from "./quotes";
export { DECIMAL_PLACES, decimal, decimalToField, decimalToNumber, parseDecimal, type Decimal } from "./decimal";
export {
  ASSET_CLASSES,
  DEFAULT_TARGETS,
  sumTargets,
  validateTargets,
  type AssetClass,
  type Targets,
} from "./classes";
export {
  centsToField,
  dateOf,
  formatDate,
  formatReais,
  formatTime,
  minutesBetween,
  reaisToCents,
  type Cents,
  type IsoDate,
  type IsoDateTime,
  type Result,
} from "@/shared";

export type { ManualScore } from "./scores";

export type { Question, QuestionToSave, Questionnaire, Answer, QuestionnaireEvaluation, QuestionnaireView } from "./questionnaires";
