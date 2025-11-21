import { Component } from '@angular/core';
import { urlValidator } from './validators/url-validator';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  methods = HTTP_METHODS;
  title = 'api-tester';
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
    // const selectedValue = event.target.value;
    // this.selectedMethod = this.methods[selectedValue];
    console.log('Selected Method:', this.selectedMethod);
  }

  onLinkChange(event: any) {
    this.link = event.target.value;
    console.log('Link changed to:', this.link);

  }
}

const HTTP_METHODS: { [key: number]: string } = {
  1: 'GET',
  2: 'POST',
  3: 'PUT',
  4: 'DELETE',
  5: 'PATCH',
  6: 'OPTIONS'
};
