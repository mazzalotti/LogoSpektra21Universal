import { Directive, HostListener, ElementRef } from '@angular/core';

@Directive({
  selector: '[appSamoSlova]'
})
export class SamoSlovaDirective {
  // Allow decimal numbers. The \. is only allowed once to occur
  private _regex: RegExp = new RegExp(/^[ЉљЊњЕеРрТтЅѕУуИиОоПпШшЃѓАаСсДдФфГгХхЈјКкЛлЧчЌќЖжЗзЏџЦцВвБбНнМмЂђЋћŠšĐđČčĆćŽža-zA-Z ]*$/g);

  // Allow key codes for special events. Reflect :
  // Backspace, tab, end, home
  private _specialKeys: Array<string> = ['Backspace', 'Tab', 'End', 'Home'];
  constructor(private el: ElementRef) { }

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    // Allow Backspace, tab, end, and home keys
    if (this._specialKeys.indexOf(event.key) !== -1) {
      return;
    }

    // Do not use event.keycode this is deprecated.
    // See: https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/keyCode
    const current: string = this.el.nativeElement.value;

    // We need this because the current value on the DOM element
    // is not yet updated with the value from this event
    const next: string = current.concat(event.key);
    if (next && !String(next).match(this._regex) ) {
      event.preventDefault();
    }
  }

  @HostListener('paste', ['$event']) onPaste(event: any) {
    // Don't allow pasted text that contains non-numerics
    const pastedText = (event.originalEvent || event).clipboardData.getData('text/plain');

    if (pastedText) {
      const regEx = new RegExp('^[ЉљЊњЕеРрТтЅѕУуИиОоПпШшЃѓАаСсДдФфГгХхЈјКкЛлЧчЌќЖжЗзЏџЦцВвБбНнМмЂђЋћŠšĐđČčĆćŽža-zA-Z ]*$');
      if (!regEx.test(pastedText)) {
        event.preventDefault();
      }
    }
  }
}
