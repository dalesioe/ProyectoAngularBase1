import { AfterViewInit, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { GifService } from '../../services/gifs.services';
import { ScrollStateService } from '../../../shared/services/scroll-state.service';

@Component({
  selector: 'app-trending-page',
  //imports: [GifsList],
  templateUrl: './trending-page.html',
})
export default class TrendingPage implements AfterViewInit{
  gifSerVice = inject(GifService);
  scrollStateService = inject(ScrollStateService);

  scrollDivRed = viewChild<ElementRef<HTMLDivElement>>('groupDiv');

  ngAfterViewInit(): void {
    const scrollDiv = this.scrollDivRed()?.nativeElement;
    if (!scrollDiv) {
      return;
    }

    scrollDiv.scrollTop = this.scrollStateService.trendingScrollState();

  }

  onScroll(event: Event){
    const scrollDiv = this.scrollDivRed()?.nativeElement;
    if (!scrollDiv) {
      return;
    }

    const scrollTop = scrollDiv.scrollTop;
    const clientHeight = scrollDiv.clientHeight;
    const scrollHeight = scrollDiv.scrollHeight;

    const isAtBottom = scrollTop + clientHeight +400 >= scrollHeight;
    this.scrollStateService.trendingScrollState.set(scrollTop);

    if (isAtBottom) {
      this.gifSerVice.loadTrendingGifs();
    }

  }
}
