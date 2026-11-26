import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { scene } from './scene.js'

// Neon rain: charcoal night surfaces with a violet cast, cool white type,
// magenta accent, neon-green success, violet pro. Dark only, like 3am is.
const { theme, problems } = makeColors({
  label: 'Neon Rain',
  only: 'dark',
  roles: { accent: '#e93d9b', danger: '#e0405a', success: '#3dc98a', warning: '#e3b341', pro: '#8b5cf6' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a0a12',
        'surface-1': '#101018',
        'surface-2': '#16161f',
        'surface-3': '#16161f',
        'text-primary': '#e8e6f0',
        'text-secondary': '#b4b0c4',
        'text-muted': '#8a8699',
      },
    },
    git: {
      added: '#4fd08a',
      removed: '#f06a7e',
      modified: '#e3b341',
      merged: '#a78bfa',
      conflicting: '#f0884d',
      closed: '#ef7585',
      draft: '#9b96ab',
    },
  },
})

const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'neon-rain', glass: { blur: 0, tint: '#0a0a12', opacity: 0.25 } },
}

const STYLED: ThemeSetArgs = {
  ...BASE,
  style: {
    Heading: { color: '#e8e6f0', letterSpacing: 1, fontWeight: 'semibold' },
    UserMessage: {
      color: '#e8e6f0',
      backgroundColor: '#141420',
      borderColor: '#2c2a40',
      borderWidth: 1,
      radius: 10,
      paddingX: 14,
      paddingY: 10,
    },
    AssistantMessage: {
      color: '#e8e6f0',
      backgroundColor: '#10101a',
      radius: 12,
      paddingX: 14,
      paddingY: 10,
    },
    ToolUse: { color: '#b4b0c4', backgroundColor: '#12121c', fontFamily: ['mono'], radius: 8, paddingX: 8 },
  },
}

export const register: Register = (on, options) => {
  const intensity = typeof options.rain === 'string' ? options.rain : 'low'

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)

    let set
    try {
      set = await $.theme.set(STYLED)
    } catch (styleError) {
      // A build that doesn't take style gets the look without it.
      $.ui.log(String(styleError))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) $.ui.status(set.reason)

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    if (e.props.scene !== 'neon-rain') return next(e)

    const { Svg } = $.ui.resolve(e)
    return (
      <Svg
        source={scene(intensity)}
        alt="A city at night in the rain: dark skyline with scattered lit windows, a magenta neon sign on the left and a cyan one on the right, their colors smeared down a wet street, rain falling in three depths"
        isInteractive
      />
    )
  })
}
