import { Component } from '@angular/core';

@Component({
  selector: 'app-part2',
  imports: [],
  templateUrl: './part2.html',
  styleUrl: './part2.scss',
})
export class Part2 {
items=[
  {
    image:'europ.png',
    title:'The euroshield gropup'
  },
  {
    image:'baltic.png',
    title:'baltic & bridge brokers'
  },
  {
    image:'nord.png',
    title:'Nord insurance'
  },{
    image:'alpine.png',
    title:'alpine crest brokers'
  }
]
}
