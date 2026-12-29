// Kleen app interactions entry: registers action, form, control and lifecycle events in order.
import { registerActionClick } from './interactions-actions.js';
import { registerControlEvents } from './interactions-controls.js';
import { registerFormEvents } from './interactions-forms.js';
import { registerLifecycleEvents } from './interactions-lifecycle.js';

export function initInteractions() {
  registerActionClick();
  registerFormEvents();
  registerControlEvents();
  registerLifecycleEvents();
}
