import { cva } from "class-variance-authority";
import { cn } from "cn";

const buttonVariantsBase = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/35 active:translate-y-px disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        default:
          "border-primary bg-primary text-primary-foreground hover:border-primary-hover hover:bg-primary-hover",
        outline:
          "border-border-strong bg-surface text-foreground hover:border-primary/35 hover:bg-surface-subtle",
        ghost: "text-foreground hover:bg-surface-subtle hover:text-foreground",
      },
      size: {
        default: "h-10 px-4",
        sm: "h-8 rounded-sm px-3 text-[0.8125rem]",
        lg: "h-11 px-5 text-[0.9375rem]",
        icon: "size-10",
        "icon-sm": "size-8 rounded-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonVariantOptions = Parameters<typeof buttonVariantsBase>[0];

function buttonVariants(options?: ButtonVariantOptions) {
  return cn(buttonVariantsBase(options));
}

export { buttonVariants };
