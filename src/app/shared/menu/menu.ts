import { Component } from '@angular/core';
import { RouterLinkActive, RouterLinkWithHref } from "@angular/router";

@Component({
  selector: 'app-menu',
  imports: [RouterLinkActive, RouterLinkWithHref],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu {
lista_menu=[
  {
    name:'solutions',
    ruta:'solutions'
  },
  {
    name:'services',
    ruta:'services'
  },
  {
    name:'clients',
    ruta:'clients'
  },
  {
    name:'about',
    ruta:'about'
  },
  {
    name:'resources',
    ruta:'resources'
  },
]
}
