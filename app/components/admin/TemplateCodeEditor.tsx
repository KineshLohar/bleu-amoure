import CodeMirror, { EditorView } from '@uiw/react-codemirror';

import {
  html,
} from '@codemirror/lang-html';

import {
  oneDark,
} from '@codemirror/theme-one-dark';

interface Props {
  value: string;

  onChange: (
    value: string,
  ) => void;
}

export function TemplateCodeEditor({
  value,
  onChange,
}: Props) {
  return (
    <div className="h-full">

      <CodeMirror
        value={value}
        maxHeight='100%'
        maxWidth='100%'
        theme={oneDark}
        extensions={[
          html(),
          EditorView.lineWrapping
        ]}
        onChange={onChange}
        basicSetup={{
          lineNumbers: true,
          foldGutter: true,
          highlightActiveLine: true,
        }}
      />

    </div>
  );
}