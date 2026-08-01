import { cva } from '@/lib/cva';
import type { VariantProps } from 'cva';
import { type ParentComponent, type JSX, splitProps } from 'solid-js';

const buttonVariants = cva({
  base: 'ring-ring inset-ring-ring inline-flex shrink-0 items-center justify-center rounded-full font-semibold whitespace-nowrap transition-all duration-150 outline-none select-none',
  variants: {
    intent: {
      primary: 'bg-primary text-primary-foreground',
      secondary: 'bg-secondary text-secondary-foreground',
      outline: 'bg-muted text-secondary-foreground border-border border',
    },
    size: {
      sm: 'h-8 px-2 py-1 text-sm',
      md: 'h-10 px-4 py-2 text-base',
      lg: 'h-12 px-4 py-2 text-lg',
    },
    disabled: {
      false: null,
      true: 'cursor-not-allowed opacity-50 transition-none',
    },
  },
  compoundVariants: [
    {
      intent: 'primary',
      disabled: false,
      class: 'hover:bg-primary/50',
    },
    {
      intent: 'secondary',
      disabled: false,
      class: 'hover:bg-secondary/50',
    },
    {
      intent: 'outline',
      disabled: false,
      class: 'hover:bg-accent/50',
    },
    {
      intent: 'primary',
      size: 'lg',
      class: 'uppercase',
    },
    {
      disabled: false,
      class: 'focus:outline-none focus-visible:inset-ring active:translate-y-px',
    },
  ],
  defaultVariants: {
    intent: 'primary',
    size: 'md',
    disabled: false,
  },
});

export const Button: ParentComponent<
  Omit<JSX.ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> &
    VariantProps<typeof buttonVariants>
> = (props) => {
  const [variants, rest] = splitProps(props, ['intent', 'size', 'disabled', 'class', 'classList']);
  return (
    <button disabled={variants.disabled} class={buttonVariants({ ...variants })} {...rest}>
      {props.children}
    </button>
  );
};
