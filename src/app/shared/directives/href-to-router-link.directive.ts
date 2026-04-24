import { Directive, HostListener } from '@angular/core';
import { Router } from '@angular/router';

@Directive({
  selector: '[appHrefToRouterLink]'
})
export class HrefToRouterLinkDirective {
  constructor(private router: Router) {
  }
  @HostListener('click', ['$event'])
  onClick(event: any) {
    
    const clickedElement = event.target;
    const targetParent = event.target.parentElement;

    if (this.canUseRouterLink(clickedElement)) {
      this.cancelClick(event);
      
      const localHref = this.getLocalUrl(clickedElement.href);
      this.router.navigate([localHref]);
    }
    
    else if (this.canUseRouterLink(targetParent)) {
      this.cancelClick(event);
      
      const localHref = this.getLocalUrl(targetParent.href);
      this.router.navigate([localHref]);
    }
  }

  private canUseRouterLink(element:any): boolean {
    
    const localAnchorClass = 'tag';

    // If element has an href and our .tag class
    return !!element.href && element.classList.contains(localAnchorClass);
  }

  // Stop the browser's default behavior (navigation)
  private cancelClick(event: any) {
    event.preventDefault();
    event.stopPropagation();
  }
  
  private getLocalUrl(href: string): string {
    const domain = window.location.host;
    return href = href.substr(href.indexOf(domain) + domain.length + 1);
  }
}
