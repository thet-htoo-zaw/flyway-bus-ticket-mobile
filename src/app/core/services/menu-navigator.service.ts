import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MenuNavigatorService {

  private originRoute: string = '/tabs/profile';

  constructor() { }

  setOrigin(route: string) {
    this.originRoute = route;
  }

  getOrigin(): string {
    return this.originRoute;
  }
}
