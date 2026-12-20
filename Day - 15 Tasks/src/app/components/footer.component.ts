import {Component} from '@angular/core';
@Component({selector:'app-footer',standalone:true,template:`<footer class="py-4 mt-5"><div class="container d-flex flex-column flex-md-row justify-content-between gap-2 small">
<span>© {{year}} CarePoint Hospital. All rights reserved.</span><span>Contact: +91 40 4567 8900 · care@carepoint.example</span>
</div></footer>`})
export class FooterComponent{year=new Date().getFullYear()}