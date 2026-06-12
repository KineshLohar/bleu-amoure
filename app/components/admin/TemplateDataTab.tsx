import CodeMirror from '@uiw/react-codemirror';

import {
  json,
} from '@codemirror/lang-json';

import {
  oneDark,
} from '@codemirror/theme-one-dark';
import { JsonValidationBadge } from './JsonValidationBadge';

interface Props {
  value: string;
  error:string | null;

  onChange: (
    value: string,
  ) => void;
}

export function TemplateDataTab({
  value,
  error,
  onChange,
}: Props) {
    return (
        <div className="h-full flex flex-col">
      
          <div className="border-b p-4">
            <JsonValidationBadge
              error={error}
            />
          </div>
      
          <div className="flex-1 min-h-0">
            <CodeMirror
              value={value}
              height="500px"
              theme={oneDark}
              extensions={[
                json(),
              ]}
              onChange={onChange}
            />
          </div>
      
        </div>
      );
}