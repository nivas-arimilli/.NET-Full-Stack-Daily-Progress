import { Component } from '@angular/core';
@Component({selector:'app-footer',standalone:true,template:`<footer class="footer"><p>© {{year}} StudentHub. All rights reserved.</p><p>Built with Angular · Student Management Application</p></footer>`,styleUrl:'./footer.component.css'})
export class FooterComponent { year=new Date().getFullYear(); }