import {Component, inject} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {rxResource} from '@angular/core/rxjs-interop';
import {ProductsService} from './shared/backend-api';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'ng-openapi-sample';

  productsService = inject(ProductsService);

  readonly booksResource = rxResource({
    stream: () => this.productsService.getProduct()
  });

}
