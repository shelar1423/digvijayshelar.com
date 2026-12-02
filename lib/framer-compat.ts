/**
 * Tiny stand-ins for the Framer APIs the original code components import.
 *
 * In Framer these drove the editor's property panel and canvas preview.
 * On this site there is no editor, so:
 * - addPropertyControls is a no-op (the control definitions stay in the
 *   component files as documentation of each prop and its default),
 * - RenderTarget always reports the live website ("preview"),
 * - useIsStaticRenderer is always false.
 */

export const RenderTarget = {
  canvas: "CANVAS",
  export: "EXPORT",
  thumbnail: "THUMBNAIL",
  preview: "PREVIEW",
  current: (): string => "PREVIEW",
  hasRestrictions: (): boolean => false,
} as const;

export function useIsStaticRenderer(): boolean {
  return false;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
type ControlDefinition = { hidden?: (props: any) => boolean; [key: string]: any }

export function addPropertyControls(_component: unknown, _controls: Record<string, ControlDefinition>): void {}
/* eslint-enable @typescript-eslint/no-explicit-any */

// Every ControlType.X used by the components resolves to a string tag.
export const ControlType = new Proxy({} as Record<string, string>, {
  get: (_t, key) => String(key),
});

export type PropertyControls = Record<string, unknown>;
