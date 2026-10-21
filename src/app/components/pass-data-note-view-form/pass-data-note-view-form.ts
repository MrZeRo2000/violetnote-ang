import {Component, computed, inject, OnInit, Signal} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {Attribute, PassNote} from '../../models/pass-data';
import {ReactiveFormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {environment} from '../../../environments/environment';
import {MatIconModule} from '@angular/material/icon';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatExpansionModule} from '@angular/material/expansion';
import {MatDividerModule} from '@angular/material/divider';
import {TooltipUtils} from '../../utils/tooltip-utils';

@Component({
  selector: 'app-pass-data-note-view-form',
  imports: [
    MatDialogModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatTooltipModule,
    MatDividerModule,
    MatExpansionModule,
  ],
  templateUrl: './pass-data-note-view-form.html',
  styleUrl: './pass-data-note-view-form.scss'
})
export class PassDataNoteViewForm implements OnInit {
  private dialogRef = inject(MatDialogRef)
  private data = inject<PassNote>(MAT_DIALOG_DATA);

  attributes: Signal<Attribute[]> = computed(() => {
    let result = [
      {name: 'System', value: this.data.system},
      {name: 'User', value: this.data.user},
      {name: 'Password', value: this.data.password},

    ];

    if (this.data.url) {
      result = [...result, {name: 'Url', value: this.data.url!}];
    }

    if (this.data.attributes && this.data.attributes.length > 0) {
      result = [...result, ...this.data.attributes];
    }

    return result;
  })

  info: Signal<string | undefined> = computed(() => this.data.info)

  copyToClipboard = TooltipUtils.copyToClipboard

  ngOnInit(): void {
    if (environment.autoHidePassNoteDelay) {
      setTimeout(() => {
        this.dialogRef.close(true);
      }, environment.autoHidePassNoteDelay);
    }
  }
}
