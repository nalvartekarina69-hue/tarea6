import { Component } from '@angular/core';
import { Part1 } from "./part1/part1";
import { Part2 } from "./part2/part2";
import { Part3 } from "./part3/part3";
import { Part4 } from "./part4/part4";

@Component({
  selector: 'app-services',
  imports: [Part1, Part2, Part3, Part4],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {

}
