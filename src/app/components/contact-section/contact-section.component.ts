import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONTACT_DATA } from '../../data/sections/contact.data';
import { LanguageService } from '../../services/language.service';

type FieldName = 'name' | 'email' | 'company' | 'topic' | 'message';
const DEFAULT_TOPIC = 'job-offer';

@Component({
  selector: 'app-contact-section',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-section.component.html',
  styleUrl: './contact-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSectionComponent {
  private readonly fb = inject(FormBuilder);
  private readonly languageService = inject(LanguageService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  private readonly nameInputRef = viewChild<ElementRef<HTMLInputElement>>('nameInput');
  private readonly emailInputRef = viewChild<ElementRef<HTMLInputElement>>('emailInput');
  private readonly messageInputRef =
    viewChild<ElementRef<HTMLTextAreaElement>>('messageInput');

  readonly contactInfo = this.languageService.contact;
  readonly activeCvPdfPath = this.languageService.cvPdfPath;
  readonly copy = this.languageService.select(CONTACT_DATA);

  readonly copyStatus = signal<'idle' | 'copied' | 'failed'>('idle');
  readonly copyLiveMessage = signal('');
  readonly formSubmitted = signal(false);
  readonly submitAttempted = signal(false);
  readonly liveErrorAnnouncement = signal('');

  readonly blurredFields = signal<Record<FieldName, boolean>>({
    name: false,
    email: false,
    company: false,
    topic: false,
    message: false,
  });

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    company: [''],
    topic: [DEFAULT_TOPIC, [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(20)]],
  });

  readonly mailtoHref = computed(() => {
    const raw = this.contactForm.getRawValue();
    const topicLabel =
      this.copy().form.topics.find((t) => t.value === raw.topic)?.label ?? raw.topic;
    const subject = encodeURIComponent(
      `[${topicLabel}] ${raw.name}${raw.company ? ' — ' + raw.company : ''}`,
    );
    const body = encodeURIComponent(
      `${raw.message}\n\n---\n${raw.name}\n${raw.email}${raw.company ? '\n' + raw.company : ''}`,
    );
    return `mailto:${this.contactInfo.email}?subject=${subject}&body=${body}`;
  });

  private copyResetTimer: ReturnType<typeof setTimeout> | null = null;
  private lastCopyAnnouncement = '';

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.copyResetTimer !== null) {
        clearTimeout(this.copyResetTimer);
      }
    });
  }

  markBlurred(field: FieldName): void {
    this.blurredFields.update((state) => ({ ...state, [field]: true }));
    const errorMsg = this.getFieldError(field);
    this.liveErrorAnnouncement.set(errorMsg ?? '');
  }

  onFieldInput(field: FieldName): void {
    if (!this.isFieldInvalid(field) && this.liveErrorAnnouncement()) {
      this.liveErrorAnnouncement.set('');
    }
  }

  isFieldInvalid(field: FieldName): boolean {
    const control = this.contactForm.controls[field];
    const shouldReveal = this.blurredFields()[field] || this.submitAttempted();
    return Boolean(shouldReveal && control.invalid);
  }

  getFieldError(field: FieldName): string | null {
    if (!this.isFieldInvalid(field)) {
      return null;
    }
    const control = this.contactForm.controls[field];
    const formCopy = this.copy().form;

    if (field === 'name') {
      if (control.hasError('required')) return formCopy.nameRequiredError;
      if (control.hasError('minlength')) return formCopy.nameMinError;
    }

    if (field === 'email') {
      if (control.hasError('required')) return formCopy.emailRequiredError;
      if (control.hasError('email')) return formCopy.emailFormatError;
    }

    if (field === 'message') {
      if (control.hasError('required')) return formCopy.messageRequiredError;
      if (control.hasError('minlength')) return formCopy.messageMinError;
    }

    return null;
  }

  getDescribedBy(field: FieldName, hintId: string | null, errorId: string): string | null {
    const ids = [hintId, this.isFieldInvalid(field) ? errorId : null].filter(
      (id): id is string => Boolean(id),
    );
    return ids.length > 0 ? ids.join(' ') : null;
  }

  onSubmit(): void {
    this.submitAttempted.set(true);
    this.contactForm.markAllAsTouched();

    if (this.contactForm.invalid) {
      this.liveErrorAnnouncement.set(this.copy().form.validationSummaryPrefix);
      this.focusFirstInvalidField();
      return;
    }

    this.liveErrorAnnouncement.set('');
    this.formSubmitted.set(true);
  }

  resetForm(): void {
    this.formSubmitted.set(false);
    this.submitAttempted.set(false);
    this.liveErrorAnnouncement.set('');
    this.blurredFields.set({
      name: false,
      email: false,
      company: false,
      topic: false,
      message: false,
    });
    this.contactForm.reset({
      name: '',
      email: '',
      company: '',
      topic: DEFAULT_TOPIC,
      message: '',
    });
  }

  async copyEmail(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const email = this.contactInfo.email;
    let succeeded = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        succeeded = true;
      } else {
        succeeded = this.legacyCopy(email);
      }
    } catch {
      succeeded = this.legacyCopy(email);
    }

    this.reportCopyFeedback(succeeded);
  }

  private reportCopyFeedback(ok: boolean): void {
    if (this.copyResetTimer !== null) {
      clearTimeout(this.copyResetTimer);
    }

    let message = ok
      ? this.copy().emailCopiedFeedback
      : this.copy().emailCopyFailedFeedback;
    if (message === this.lastCopyAnnouncement) {
      message += '\u00A0';
    }
    this.lastCopyAnnouncement = message;

    this.copyStatus.set(ok ? 'copied' : 'failed');
    this.copyLiveMessage.set(message);

    this.copyResetTimer = setTimeout(() => {
      this.copyStatus.set('idle');
      this.copyLiveMessage.set('');
      this.copyResetTimer = null;
    }, 2400);
  }

  private legacyCopy(text: string): boolean {
    const previousFocus = document.activeElement as HTMLElement | null;
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0;';
    document.body.append(field);
    field.select();
    try {
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      field.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  }

  private focusFirstInvalidField(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (this.contactForm.controls.name.invalid) {
      this.nameInputRef()?.nativeElement.focus();
      return;
    }
    if (this.contactForm.controls.email.invalid) {
      this.emailInputRef()?.nativeElement.focus();
      return;
    }
    if (this.contactForm.controls.message.invalid) {
      this.messageInputRef()?.nativeElement.focus();
    }
  }
}
