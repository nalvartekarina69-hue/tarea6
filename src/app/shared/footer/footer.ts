import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
lista_footer=[
  'solutions', 'services','clients', 'About', 'resources'
]
list_icons=[
  'fa-brands fa-linkedin','fa-brands fa-square-facebook',
  'fa-brands fa-square-instagram','fa-brands fa-x-twitter'
]
}
