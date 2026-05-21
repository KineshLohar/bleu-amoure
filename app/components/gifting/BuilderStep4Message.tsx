/**
 * STEP 4 — GIFT MESSAGE — Bleu Amoure
 *
 * Production version.
 * Uses new context state model.
 */

import {useState} from 'react';
import {cn} from '~/lib/utils';
import {useGiftBuilder} from './GiftBuilderContext';

const PROMPTS = [
  'With love, on a day worth remembering.',
  'For the woman who has always known exactly who she is.',
  'Worn once for the occasion. Kept for a lifetime.',
  'Because you deserve something that lasts.',
  'From someone who wanted to say more than words allow.',
];

const MAX_RECIPIENT = 80;
const MAX_SENDER = 80;
const MAX_MESSAGE = 500;

export function BuilderStep4Message() {
  const {
    state,
    setRecipientName,
    setSenderName,
    setMessage,
  } = useGiftBuilder();

  const [focusedField, setFocusedField] =
    useState<
      'recipient' |
      'sender' |
      'message' |
      null
    >(null);

  const wordCount =
    state.message.trim()
      ? state.message
          .trim()
          .split(/\s+/)
          .length
      : 0;

  function applyPrompt(
    prompt: string,
  ) {
    setMessage(prompt);
  }

  function clearAll() {
    setRecipientName('');
    setSenderName('');
    setMessage('');
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-4">
        {/* <p
          className="font-sans text-gold-600 mb-3"
          style={{
            fontSize:
              '0.625rem',
            letterSpacing:
              '0.25em',
            textTransform:
              'uppercase',
          }}
        >
          Step 4 of 5
        </p> */}

        <h2
          className="font-serif text-navy-900 font-light tracking-tight mb-1"
          style={{
            fontSize:
              'clamp(1rem, 3vw, 2rem)',
            lineHeight:
              1.1,
          }}
        >
          What do you want to say?
        </h2>

        <p
          className="font-sans text-ink-soft font-light"
          style={{
            fontSize:
              '0.8375rem',
            lineHeight:
              1.7,
          }}
        >
          We will write this by hand on proper paper and place it inside the box.
          Optional — but most people find something worth saying.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* LEFT */}
        <div className="space-y-3">
          {/* Recipient */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label
                htmlFor="recipient-name"
                className="font-sans font-medium text-navy-900"
                style={{
                  fontSize:
                    '0.7rem',
                  letterSpacing:
                    '0.16em',
                  textTransform:
                    'uppercase',
                }}
              >
                Recipient Name
              </label>

              <span
                className="font-sans text-ink-muted"
                style={{
                  fontSize:
                    '0.75rem',
                }}
              >
                {
                  state
                    .recipientName
                    .length
                }/{MAX_RECIPIENT}
              </span>
            </div>

            <input
              id="recipient-name"
              type="text"
              maxLength={
                MAX_RECIPIENT
              }
              value={
                state.recipientName
              }
              onChange={(
                e,
              ) =>
                setRecipientName(
                  e.target.value,
                )
              }
              onFocus={() =>
                setFocusedField(
                  'recipient',
                )
              }
              onBlur={() =>
                setFocusedField(
                  null,
                )
              }
              placeholder="Who is this for?"
              className={cn(
                'w-full px-5 py-2 rounded-md border bg-white font-sans text-navy-900 placeholder:text-ink-muted/40 focus:outline-none transition-all duration-300',
                focusedField ===
                  'recipient'
                  ? 'border-gold-500 shadow-[0_0_0_3px_rgba(201,168,76,0.07)]'
                  : 'border-pearl hover:border-navy-900/20',
              )}
              style={{
                fontSize:
                  '0.9375rem',
              }}
            />
          </div>

          {/* Sender */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="sender-name"
                className="font-sans font-medium text-navy-900"
                style={{
                  fontSize:
                    '0.7rem',
                  letterSpacing:
                    '0.16em',
                  textTransform:
                    'uppercase',
                }}
              >
                From
              </label>

              <span
                className="font-sans text-ink-muted"
                style={{
                  fontSize:
                    '0.75rem',
                }}
              >
                {
                  state
                    .senderName
                    .length
                }/{MAX_SENDER}
              </span>
            </div>

            <input
              id="sender-name"
              type="text"
              maxLength={
                MAX_SENDER
              }
              value={
                state.senderName
              }
              onChange={(
                e,
              ) =>
                setSenderName(
                  e.target.value,
                )
              }
              onFocus={() =>
                setFocusedField(
                  'sender',
                )
              }
              onBlur={() =>
                setFocusedField(
                  null,
                )
              }
              placeholder="Your name"
              className={cn(
                'w-full px-5 py-2 rounded-md border bg-white font-sans text-navy-900 placeholder:text-ink-muted/40 focus:outline-none transition-all duration-300',
                focusedField ===
                  'sender'
                  ? 'border-gold-500 shadow-[0_0_0_3px_rgba(201,168,76,0.07)]'
                  : 'border-pearl hover:border-navy-900/20',
              )}
              style={{
                fontSize:
                  '0.9375rem',
              }}
            />
          </div>

          {/* Message */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label
                htmlFor="gift-message"
                className="font-sans font-medium text-navy-900"
                style={{
                  fontSize:
                    '0.7rem',
                  letterSpacing:
                    '0.16em',
                  textTransform:
                    'uppercase',
                }}
              >
                Your Message
              </label>

              <span
                className={cn(
                  'font-sans transition-colors duration-200',
                  state.message
                    .length > 430
                    ? 'text-gold-700'
                    : 'text-ink-muted',
                )}
                style={{
                  fontSize:
                    '0.75rem',
                }}
              >
                {
                  state.message
                    .length
                }/{MAX_MESSAGE}
              </span>
            </div>

            <textarea
              id="gift-message"
              rows={3}
              maxLength={
                MAX_MESSAGE
              }
              value={
                state.message
              }
              onChange={(
                e,
              ) =>
                setMessage(
                  e.target.value,
                )
              }
              onFocus={() =>
                setFocusedField(
                  'message',
                )
              }
              onBlur={() =>
                setFocusedField(
                  null,
                )
              }
              placeholder="Write something that matters. We will write it exactly as you have."
              className={cn(
                'w-full px-5 py-2 rounded-md border bg-white font-sans text-navy-900 placeholder:text-ink-muted/40 resize-none focus:outline-none transition-all duration-300',
                focusedField ===
                  'message'
                  ? 'border-gold-500 shadow-[0_0_0_3px_rgba(201,168,76,0.07)]'
                  : 'border-pearl hover:border-navy-900/20',
              )}
              style={{
                fontSize:
                  '0.8375rem',
                lineHeight:
                  1.8,
              }}
            />

            <div className="flex items-center justify-between mt-2">
              <p
                className="font-sans text-ink-muted italic"
                style={{
                  fontSize:
                    '0.75rem',
                }}
              >
                {state.message
                  .length === 0
                  ? 'Say something that can be kept.'
                  : `${wordCount} ${wordCount === 1 ? 'word' : 'words'} — written by hand inside the box.`}
              </p>
            </div>
          </div>

          {/* Prompts */}
          <div>
            <p
              className="font-sans text-ink-muted mb-3"
              style={{
                fontSize:
                  '0.7rem',
                letterSpacing:
                  '0.12em',
                textTransform:
                  'uppercase',
              }}
            >
              Need a starting point?
            </p>

            <div className="space-y-2">
              {PROMPTS.map(
                (
                  prompt,
                ) => (
                  <button
                    key={
                      prompt
                    }
                    onClick={() =>
                      applyPrompt(
                        prompt,
                      )
                    }
                    className={cn(
                      'w-full text-left px-4 py-3 rounded-xl border font-sans font-light transition-all duration-200',
                      state.message ===
                        prompt
                        ? 'border-gold-500/50 bg-gold-500/5 text-gold-800'
                        : 'border-pearl hover:border-navy-900/25 text-ink-soft hover:text-navy-900',
                    )}
                    style={{
                      fontSize:
                        '0.8125rem',
                      lineHeight:
                        1.6,
                    }}
                  >
                    &ldquo;
                    {prompt}
                    &rdquo;
                  </button>
                ),
              )}
            </div>
          </div>

          {/* Clear */}
          {(state.message ||
            state.senderName ||
            state.recipientName) && (
            <button
              onClick={
                clearAll
              }
              className="font-sans text-ink-muted hover:text-navy-900 transition-colors underline underline-offset-2"
              style={{
                fontSize:
                  '0.8rem',
              }}
            >
              Clear everything
            </button>
          )}
        </div>

        {/* RIGHT */}
        <div className="lg:sticky lg:top-8 lg:self-start">
          <p
            className="font-sans text-ink-muted mb-4"
            style={{
              fontSize:
                '0.7rem',
              letterSpacing:
                '0.12em',
              textTransform:
                'uppercase',
            }}
          >
            Preview
          </p>

          <div
            className="relative bg-white rounded-2xl p-8 border border-pearl shadow-luxury"
            style={{
              transform:
                'rotate(1deg)',
            }}
          >
            {/* Brand */}
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-6 h-6 rounded-full bg-navy-900 flex items-center justify-center">
                <span
                  className="font-serif text-gold-400 font-light leading-none"
                  style={{
                    fontSize:
                      '0.75rem',
                  }}
                >
                  B
                </span>
              </div>

              <span
                className="font-sans text-navy-900 font-medium"
                style={{
                  fontSize:
                    '0.7rem',
                  letterSpacing:
                    '0.1em',
                }}
              >
                Bleu Amoure
              </span>
            </div>

            <div className="h-px w-10 bg-gradient-to-r from-gold-500 to-transparent mb-6" />

            {/* To */}
            {state.recipientName && (
              <p
                className="font-sans text-navy-900 mb-4"
                style={{
                  fontSize:
                    '0.8rem',
                }}
              >
                To:{' '}
                <span className="font-medium">
                  {
                    state
                      .recipientName
                  }
                </span>
              </p>
            )}

            {/* Message */}
            <div
              className="font-serif text-navy-900/65 font-light italic leading-relaxed min-h-[120px]"
              style={{
                fontSize:
                  '1rem',
                lineHeight:
                  1.8,
              }}
            >
              {state.message ? (
                <>&ldquo;{state.message}&rdquo;</>
              ) : (
                <span className="text-ink-muted/40 not-italic">
                  Your message will appear here...
                </span>
              )}
            </div>

            {/* Signature */}
            <div className="mt-7 pt-5 border-t border-pearl">
              <div className="h-px w-20 bg-navy-900/12 mb-1.5" />

              <p
                className="font-sans text-ink-muted"
                style={{
                  fontSize:
                    '0.7rem',
                  letterSpacing:
                    '0.08em',
                }}
              >
                {state.senderName
                  ? `From ${state.senderName}`
                  : 'Your signature here'}
              </p>
            </div>
          </div>

          {/* Shadow */}
          <div
            className="h-full w-full rounded-2xl bg-ivory-dark border border-pearl -z-10"
            style={{
              position:
                'absolute',
              top: '8px',
              left: '8px',
              right:
                '-8px',
              bottom:
                '-8px',
              transform:
                'rotate(-1deg)',
            }}
          />

          <p
            className="font-sans text-ink-muted mt-8 leading-relaxed"
            style={{
              fontSize:
                '0.8rem',
              lineHeight:
                1.7,
            }}
          >
            We write this by hand exactly as written.
            The note is placed inside the box before sealing.
          </p>
        </div>
      </div>
    </div>
  );
}

// /**
//  * STEP 4 — GIFT MESSAGE — Bleu Amoure
//  *
//  * Textarea on the left. Live preview of the handwritten card on the right.
//  * Optional — customer can skip.
//  * 280 char max. Counter. Writing prompts if they get stuck.
//  */

// import {useState} from 'react';
// import {cn} from '~/lib/utils';
// import {useGiftBuilder} from './GiftBuilderContext';

// const PROMPTS = [
//   'With love, on a day worth remembering.',
//   'For the woman who has always known exactly who she is.',
//   'Worn once for the occasion. Kept for a lifetime.',
//   'Because you deserve something that lasts.',
//   'From someone who wanted to say more than words allow.',
// ];

// export function BuilderStep4Message() {
//   const {state, setMessage} = useGiftBuilder();
//   const [focused, setFocused] = useState(false);

//   const handlePrompt = (prompt: string) => {
//     setMessage(prompt);
//   };

//   const wordCount = state.message.trim()
//     ? state.message.trim().split(/\s+/).length
//     : 0;

//   return (
//     <div>
//       {/* Step headline */}
//       <div className="mb-10">
//         <p
//           className="font-sans text-gold-600 mb-3"
//           style={{
//             fontSize: '0.625rem',
//             letterSpacing: '0.25em',
//             textTransform: 'uppercase',
//           }}
//         >
//           Step 4 of 5
//         </p>
//         <h2
//           className="font-serif text-navy-900 font-light tracking-tight mb-3"
//           style={{fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', lineHeight: 1.1}}
//         >
//           What do you want to say?
//         </h2>
//         <p
//           className="font-sans text-ink-soft font-light"
//           style={{fontSize: '0.9375rem', lineHeight: 1.7}}
//         >
//           We will write this by hand on proper paper and place it inside the box.
//           This step is optional — but most people find something worth saying.
//         </p>
//       </div>

//       <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">

//         {/* Left — input */}
//         <div className="space-y-5">
//           {/* Textarea */}
//           <div>
//             <div className="flex items-center justify-between mb-3">
//               <label
//                 htmlFor="gift-message"
//                 className="font-sans font-medium text-navy-900"
//                 style={{
//                   fontSize: '0.7rem',
//                   letterSpacing: '0.16em',
//                   textTransform: 'uppercase',
//                 }}
//               >
//                 Your Message
//               </label>
//               <span
//                 className={cn(
//                   'font-sans transition-colors duration-200',
//                   state.message.length > 240
//                     ? 'text-gold-700'
//                     : 'text-ink-muted',
//                 )}
//                 style={{fontSize: '0.75rem'}}
//               >
//                 {state.message.length}/280
//               </span>
//             </div>

//             <textarea
//               id="gift-message"
//               value={state.message}
//               onChange={(e) => setMessage(e.target.value)}
//               onFocus={() => setFocused(true)}
//               onBlur={() => setFocused(false)}
//               placeholder="Write something that matters. We will write it exactly as you have."
//               maxLength={280}
//               rows={6}
//               className={cn(
//                 'w-full px-5 py-4 rounded-2xl border bg-white font-sans text-navy-900 placeholder:text-ink-muted/40 resize-none focus:outline-none transition-all duration-300',
//                 focused
//                   ? 'border-gold-500 shadow-[0_0_0_3px_rgba(201,168,76,0.07)]'
//                   : 'border-pearl hover:border-navy-900/20',
//               )}
//               style={{fontSize: '0.9375rem', lineHeight: 1.8}}
//             />

//             <div className="flex items-center justify-between mt-2">
//               <p
//                 className="font-sans text-ink-muted italic"
//                 style={{fontSize: '0.75rem'}}
//               >
//                 {state.message.length === 0
//                   ? 'Say something that can be kept.'
//                   : `${wordCount} ${wordCount === 1 ? 'word' : 'words'} — written by hand, inside the box.`}
//               </p>
//             </div>
//           </div>

//           {/* Writing prompts */}
//           <div>
//             <p
//               className="font-sans text-ink-muted mb-3"
//               style={{
//                 fontSize: '0.7rem',
//                 letterSpacing: '0.12em',
//                 textTransform: 'uppercase',
//               }}
//             >
//               Need a starting point?
//             </p>
//             <div className="space-y-2">
//               {PROMPTS.map((prompt) => (
//                 <button
//                   key={prompt}
//                   onClick={() => handlePrompt(prompt)}
//                   className={cn(
//                     'w-full text-left px-4 py-3 rounded-xl border font-sans font-light transition-all duration-200',
//                     state.message === prompt
//                       ? 'border-gold-500/50 bg-gold-500/5 text-gold-800'
//                       : 'border-pearl hover:border-navy-900/25 text-ink-soft hover:text-navy-900',
//                   )}
//                   style={{fontSize: '0.8125rem', lineHeight: 1.6}}
//                 >
//                   &ldquo;{prompt}&rdquo;
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Skip option */}
//           {state.message.length > 0 && (
//             <button
//               onClick={() => setMessage('')}
//               className="font-sans text-ink-muted hover:text-navy-900 transition-colors underline underline-offset-2"
//               style={{fontSize: '0.8rem'}}
//             >
//               Clear message
//             </button>
//           )}
//         </div>

//         {/* Right — live preview card */}
//         <div className="lg:sticky lg:top-8 lg:self-start">
//           <p
//             className="font-sans text-ink-muted mb-4"
//             style={{
//               fontSize: '0.7rem',
//               letterSpacing: '0.12em',
//               textTransform: 'uppercase',
//             }}
//           >
//             Preview
//           </p>

//           {/* Card preview — mimics the physical card */}
//           <div
//             className="relative bg-white rounded-2xl p-8 border border-pearl shadow-luxury"
//             style={{transform: 'rotate(1deg)'}}
//           >
//             {/* Bleu Amoure mark */}
//             <div className="flex items-center gap-2.5 mb-6">
//               <div className="w-6 h-6 rounded-full bg-navy-900 flex items-center justify-center">
//                 <span
//                   className="font-serif text-gold-400 font-light leading-none"
//                   style={{fontSize: '0.75rem'}}
//                 >
//                   B
//                 </span>
//               </div>
//               <div>
//                 <span
//                   className="font-sans text-navy-900 font-medium"
//                   style={{fontSize: '0.7rem', letterSpacing: '0.1em'}}
//                 >
//                   Bleu Amoure
//                 </span>
//               </div>
//             </div>

//             {/* Gold rule */}
//             <div className="h-px w-10 bg-gradient-to-r from-gold-500 to-transparent mb-6" />

//             {/* Message preview */}
//             <div
//               className="font-serif text-navy-900/65 font-light italic leading-relaxed min-h-[80px]"
//               style={{fontSize: '1rem', lineHeight: 1.8}}
//             >
//               {state.message ? (
//                 <>&ldquo;{state.message}&rdquo;</>
//               ) : (
//                 <span className="text-ink-muted/40 not-italic">
//                   Your message will appear here...
//                 </span>
//               )}
//             </div>

//             {/* Signature line */}
//             <div className="mt-7 pt-5 border-t border-pearl">
//               <div className="h-px w-20 bg-navy-900/12 mb-1.5" />
//               <p
//                 className="font-sans text-ink-muted"
//                 style={{fontSize: '0.7rem', letterSpacing: '0.08em'}}
//               >
//                 Your signature here
//               </p>
//             </div>
//           </div>

//           {/* Behind card — decorative */}
//           <div
//             className="h-full w-full rounded-2xl bg-ivory-dark border border-pearl -z-10"
//             style={{
//               position: 'absolute',
//               top: '8px',
//               left: '8px',
//               right: '-8px',
//               bottom: '-8px',
//               transform: 'rotate(-1deg)',
//             }}
//           />

//           {/* Note below preview */}
//           <p
//             className="font-sans text-ink-muted mt-8 leading-relaxed"
//             style={{fontSize: '0.8rem', lineHeight: 1.7}}
//           >
//             We write this by hand, exactly as you have written it.
//             The card is placed inside the box, sealed before it leaves us.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }