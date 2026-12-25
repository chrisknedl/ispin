import { Component, input } from '@angular/core';
import { Vinyl } from '../../model/vinyl';

@Component({
    imports: [],
    selector: 'app-vinyl-details',
    styleUrl: './vinyl-details.scss',
    templateUrl: './vinyl-details.html',
})
export class VinylDetails {
    vinyl = input.required<Vinyl>();
}
