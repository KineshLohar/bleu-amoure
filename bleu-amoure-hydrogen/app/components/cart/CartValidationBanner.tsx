import type {
    CheckoutValidationResult,
  } from '~/lib/checkout/checkout.types';
  
  interface Props {
    validation:
      CheckoutValidationResult;
  }
  
  export function CartValidationBanner({
    validation,
  }: Props) {
  
    if (
      validation.valid
    ) {
      return null;
    }
  
    return (
      <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-5">
        <h3 className="font-medium text-red-700 mb-3">
          Please resolve the following issues before checkout
        </h3>
  
        <ul className="space-y-2">
          {validation.issues.map(
            (
              issue,
              index,
            ) => (
              <li
                key={`${issue.lineId}-${index}`}
                className="text-sm text-red-600"
              >
                • {issue.message}
              </li>
            ),
          )}
        </ul>
      </div>
    );
  }