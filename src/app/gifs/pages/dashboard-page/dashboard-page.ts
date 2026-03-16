import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";
import { GifsSideMenu } from "../../components/side-menu/side-menu";

@Component({
  selector: 'app-dashboard-page',
  imports: [RouterOutlet, GifsSideMenu],
  templateUrl: './dashboard-page.html',
})
export default class DashboardPage { }
