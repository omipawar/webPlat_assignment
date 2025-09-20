
import { animate, query, stagger, style, transition, trigger } from '@angular/animations';

export const fadeIn = trigger('fadeIn', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(8px)' }),
    animate('320ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
  ])
]);

export const slideFromTop = trigger('slideFromTop', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(-12px)' }),
    animate('360ms cubic-bezier(.2,.8,.2,1)', style({ opacity: 1, transform: 'translateY(0)' }))
  ])
]);

export const listStagger = trigger('listStagger', [
  transition('* => *', [
    query(':enter', [
      style({ opacity: 0, transform: 'translateY(8px)' }),
      stagger(80, [
        animate('300ms ease-out', style({ opacity:1, transform: 'translateY(0)' }))
      ])
    ], { optional: true })
  ])
]);

export const shake = trigger('shake', [
  transition('* => invalid', [
    query(':self', [
      style({ transform: 'translateX(0)' }),
      animate('80ms', style({ transform: 'translateX(-8px)' })),
      animate('80ms', style({ transform: 'translateX(8px)' })),
      animate('80ms', style({ transform: 'translateX(-6px)' })),
      animate('80ms', style({ transform: 'translateX(0)' }))
    ], { optional: true })
  ])
]);
