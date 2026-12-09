import type { ReactNode } from "react";
import { ViewTransition } from "react";

type Props = {
  children: ReactNode;
};

/**
 * Crossfade curto entre páginas. O header e o rodapé ficam no layout, por
 * isso só o conteúdo do `main` participa na transição.
 */
function PageTransition({ children }: Props) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}

export { PageTransition };
