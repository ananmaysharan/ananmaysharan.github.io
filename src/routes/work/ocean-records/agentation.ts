import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { Agentation } from 'agentation';

export function mountAgentation(element: HTMLElement) {
    const root = createRoot(element);
    root.render(createElement(Agentation));
    return () => root.unmount();
}
