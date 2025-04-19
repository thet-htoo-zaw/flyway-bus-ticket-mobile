import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { IonicModule, PopoverController } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';
import { FileDownloadService } from 'src/app/core/services/file-download.service';
@Component({
  selector: 'app-popover',
  templateUrl: './popover.component.html',
  styleUrls: ['./popover.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    TranslateModule,
    CommonModule
  ]
})
export class PopoverComponent implements OnInit {


  @ViewChild('savePhoto', { static: false }) saveElement!: ElementRef;

  constructor(
    private _popoverCrl: PopoverController,
    private _fileDownloadService: FileDownloadService,
  ) { }

  ngOnInit() {

  }

  dismiss() {
    this._popoverCrl.dismiss();
  }
  action(selected: string) {
    this._popoverCrl.dismiss({
      action: selected
    })
  }

}
