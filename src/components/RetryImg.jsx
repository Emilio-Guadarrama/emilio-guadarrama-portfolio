/* ── <img> that tries again when the file fails to load ───────────────
 * A photo can fail for a moment (dropped connection, a request cancelled
 * during a redeploy, a flaky mobile network). The browser then keeps the
 * broken image until the page reloads. This retries twice, after 1 s and 3 s,
 * with a throwaway query string so the failed response is not reused, and
 * without srcset, so the retry asks for the original photo. The
 * `key` makes the retry count start again whenever the photo changes.
 * ─────────────────────────────────────────────────────────────────── */

import { useEffect, useRef, useState } from 'react'

const DELAYS = [1000, 3000]

function Inner({ src, srcSet, sizes, onError, ...rest }) {
  const [attempt, setAttempt] = useState(0)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleError = (e) => {
    onError?.(e)
    if (attempt >= DELAYS.length) return
    timer.current = setTimeout(() => setAttempt((a) => a + 1), DELAYS[attempt])
  }

  const url = attempt && src ? `${src}${src.includes('?') ? '&' : '?'}retry=${attempt}` : src
  return <img sizes={attempt ? undefined : sizes} srcSet={attempt ? undefined : srcSet} src={url} onError={handleError} {...rest} />
}

export default function RetryImg(props) {
  return <Inner key={props.src} {...props} />
}
