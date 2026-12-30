import animate from 'tailwindcss-animate';

// Brand values live in src/styles/tokens.css. `token` keeps opacity modifiers such as bg-selected/10 working.
const token = (name) => `color-mix(in srgb, var(--${name}) calc(<alpha-value> * 100%), transparent)`;
const tokens = (...names) => Object.fromEntries(names.map((name) => [name, token(name)]));

const config = {
  darkMode: ['class'],
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      borderRadius: {
        xs: 'var(--radius-xs)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        focus: 'var(--shadow-focus)',
      },
      // The brand's space-4 to space-128 are Tailwind's own 1 to 32, so only the control and icon sizes are added.
      spacing: {
        'control-sm': 'var(--size-control-sm)',
        'control-md': 'var(--size-control-md)',
        'control-lg': 'var(--size-control-lg)',
        'icon-sm': 'var(--size-icon-sm)',
        'icon-md': 'var(--size-icon-md)',
        'icon-lg': 'var(--size-icon-lg)',
      },
      maxWidth: {
        content: 'var(--size-content)',
        reading: 'var(--size-reading)',
      },
      opacity: {
        disabled: 'var(--opacity-disabled)',
      },
      zIndex: {
        dropdown: 'var(--z-dropdown)',
        overlay: 'var(--z-overlay)',
        toast: 'var(--z-toast)',
      },
      colors: {
        ...tokens(
          'selected', 'focus', 'scrim',
          'surface-page', 'surface-raised', 'surface-sunken', 'surface-selected', 'surface-inverse',
          'border', 'border-strong', 'border-control',
          'ink', 'ink-secondary', 'ink-muted', 'ink-inverse',
          'brand-charcoal',
          'brand-teal', 'brand-teal-strong', 'brand-teal-text', 'brand-teal-tint',
          'brand-blue', 'brand-blue-strong', 'brand-blue-text', 'brand-blue-tint',
          'on-brand-teal', 'on-brand-blue', 'on-selected', 'on-warning', 'on-danger', 'control-thumb',
          'success', 'success-text', 'success-tint',
          'warning', 'warning-text', 'warning-tint',
          'danger', 'danger-text', 'danger-tint',
          'info', 'info-text', 'info-tint',
        ),
        // shadcn's names, pointed at the brand tokens, so its components follow the theme as generated.
        background: token('surface-raised'),
        foreground: token('ink'),
        card: { DEFAULT: token('surface-raised'), foreground: token('ink') },
        popover: { DEFAULT: token('surface-raised'), foreground: token('ink') },
        primary: { DEFAULT: token('selected'), foreground: token('on-selected') },
        secondary: { DEFAULT: token('surface-sunken'), foreground: token('ink') },
        muted: { DEFAULT: token('surface-sunken'), foreground: token('ink-muted') },
        accent: { DEFAULT: token('brand-teal-tint'), foreground: token('ink') },
        destructive: { DEFAULT: token('danger'), foreground: token('on-danger') },
        input: token('border-control'),
        ring: token('focus'),
        // PROVISIONAL: the brand manual has no data-visualisation palette yet.
        chart: {
          1: token('brand-teal'),
          2: token('brand-blue'),
          3: token('success'),
          4: token('warning'),
          5: token('danger'),
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      // A new name here must also be added to the class merging in src/lib/utils.ts.
      fontSize: {
        'display-xl': ['72px', { lineHeight: '76px', fontWeight: '700', letterSpacing: '-0.03em' }],
        'display-lg': ['56px', { lineHeight: '60px', fontWeight: '700', letterSpacing: '-0.025em' }],
        'display-md': ['40px', { lineHeight: '44px', fontWeight: '700', letterSpacing: '-0.02em' }],
        amount: ['40px', { lineHeight: '44px', fontWeight: '600', letterSpacing: '-0.02em' }],
        'heading-1': ['32px', { lineHeight: '38px', fontWeight: '700', letterSpacing: '-0.015em' }],
        'heading-2': ['24px', { lineHeight: '30px', fontWeight: '600', letterSpacing: '-0.01em' }],
        'heading-3': ['20px', { lineHeight: '26px', fontWeight: '600', letterSpacing: '-0.01em' }],
        'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        body: ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        'label-lg': ['16px', { lineHeight: '20px', fontWeight: '600' }],
        label: ['14px', { lineHeight: '18px', fontWeight: '600' }],
        caption: ['12px', { lineHeight: '16px', fontWeight: '500' }],
        overline: ['12px', { lineHeight: '16px', fontWeight: '600', letterSpacing: '0.06em' }],
        code: ['14px', { lineHeight: '20px', fontWeight: '500' }],
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'collapsible-down': {
          from: { height: '0', opacity: '0' },
          to: { height: 'var(--radix-collapsible-content-height)', opacity: '1' },
        },
        'collapsible-up': {
          from: { height: 'var(--radix-collapsible-content-height)', opacity: '1' },
          to: { height: '0', opacity: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'collapsible-down': 'collapsible-down 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
        'collapsible-up': 'collapsible-up 0.2s ease-in',
      },
    },
  },
  plugins: [animate],
};

export default config;
