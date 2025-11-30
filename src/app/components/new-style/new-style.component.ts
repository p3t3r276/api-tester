import { Component } from '@angular/core';
import { HTTP_METHODS } from 'src/constants/HTTP_METHODS';

@Component({
  selector: 'app-new-style',
  templateUrl: './new-style.component.html',
  // styleUrls: ['./old-style.component.scss']
})
export class NewStyleComponent {
  methods = HTTP_METHODS;
  link: string = '';
  selectedMethod: any;
  options: any[] = [];

  constructor() {
    for (const key in HTTP_METHODS) {
      if (HTTP_METHODS.hasOwnProperty(key)) {
        this.options.push({ label: HTTP_METHODS[key], value: key });
      }
    }

    this.selectedMethod = 1;
  }

  onSelectionChange(event: any) {
    console.log('Selected Method:', this.selectedMethod);
  }

  onLinkChange(event: any) {
    this.link = event.target.value;
    console.log('Link changed to:', this.link);
  }
}
