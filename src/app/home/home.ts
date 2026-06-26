import { Component } from '@angular/core';
import { Accordian } from "../hpage/accordian/accordian";
import { Carousel } from "../hpage/carousel/carousel";

@Component({
  selector: 'app-home',
  imports: [Carousel,Accordian],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
