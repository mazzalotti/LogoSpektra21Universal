import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { HttpService } from '../../../services/http.service';
import { Message, MessageService } from 'primeng/api';
import { PrimeNGConfig } from "primeng/api";
import { finalize, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

export const atLeastOneValidator = (keys: string[]) => {
  return (group: FormGroup) => {
    const { controls } = group;
    return keys.some(key => controls[key] && !!controls[key].value)
      ? null
      : { atLeastOne: 'true' };
  };
};

@Component({
  selector: 'app-send-contact-form',
  templateUrl: './send-contact-form.component.html',
  styleUrls: ['./send-contact-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SendContactFormComponent implements OnInit, OnDestroy {
  public saveButtonDisabled: boolean = false;
  public submitted: boolean = false;
  public form: FormGroup = this.fb.group({
  });

  private invalidFormMessage: Message = { severity: 'error', summary: 'Greška', detail: 'Nisu popunjena sva polja ispravno.' };

  private destroy$: Subject<boolean> = new Subject<boolean>();

  private samoSlovaSR: string = "[ЉљЊњЕеРрТтЅѕУуИиОоПпШшЃѓАаСсДдФфГгХхЈјКкЛлЧчЌќЖжЗзЏџЦцВвБбНнМмЂђЋћŠšĐđČčĆćŽža-zA-Z ]*";

  constructor(
    private fb: FormBuilder,
    private service: HttpService,
    private messageService: MessageService,
    private primengConfig: PrimeNGConfig,
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      ime: new FormControl('', [Validators.required, Validators.pattern(this.samoSlovaSR)]),
      prezime: new FormControl('', [Validators.required, Validators.pattern(this.samoSlovaSR)]),
      telefon: new FormControl('', [Validators.minLength(9)]),
      email: new FormControl(null, Validators.email),
      poruka: new FormControl(null, Validators.required),
    },
      
      { validators: atLeastOneValidator(['telefon', 'email'])}
    );
    this.primengConfig.ripple = true;
  }

  ngOnDestroy(): void {
    this.destroy$.next(true);
    this.destroy$.unsubscribe();
  }

  sendContact() {
    this.submitted = true;

    if (this.form.invalid) {
      console.log('nije prošlo');
      this.messageService.add(this.invalidFormMessage);
      return;
    }

    this.saveButtonDisabled = true;

    this.service.httpPost(`contact/contact_send/`, this.service.removeEmptyOrNull(this.form.value))
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.saveButtonDisabled = false))
      .subscribe((data: Message) => {
        console.log('poslat kontakt');

        this.messageService.add(data);

        this.form.reset();
        this.submitted = false;
      });

  }

}
