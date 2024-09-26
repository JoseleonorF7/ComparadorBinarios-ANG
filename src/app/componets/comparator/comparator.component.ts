import { Component } from '@angular/core';
import { ComparatorService } from '../../services/comparator.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-comparator',
  templateUrl: './comparator.component.html',
  styleUrls: ['./comparator.component.css']
})
export class ComparatorComponent {
  binaryA: string = '';
  binaryB: string = '';
  selectedBinaryA: string = '';
  selectedBinaryB: string = '';
  differingPositions: number[] = [];
  markedBinaryA: SafeHtml = '';
  markedBinaryB: SafeHtml = '';
  errorMessage: string = ''; // Para manejar mensajes de error
  isBinaryAEditable: boolean = true;
  isBinaryBEditable: boolean = true;

  // Predefinidos para los números binarios de 128 bits
  predefinedBinaries: string[] = [
    '0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
    '1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111',
    '1010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010',
    '1100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100',
    '0011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011'
  ];

  constructor(private binaryService: ComparatorService, private sanitizer: DomSanitizer) { }

  // Método para sanitizar HTML
  getSanitizedHTML(content: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(content);
  }

  onBinaryAChange() {
    this.binaryA = this.selectedBinaryA; // Actualiza el valor del input
    this.isBinaryAEditable = true; // Permite editar el input
  }

  onBinaryAInput() {
    this.isBinaryAEditable = true; // Permite que el usuario siga editando
  }

  onBinaryBChange() {
    this.binaryB = this.selectedBinaryB; // Actualiza el valor del input
    this.isBinaryBEditable = true; // Permite editar el input
  }

  onBinaryBInput() {
    this.isBinaryBEditable = true; // Permite que el usuario siga editando
  }

  compare(): void {
    this.errorMessage = ''; // Resetea el mensaje de error antes de hacer la petición

    this.binaryService.compareBinaries(this.binaryA, this.binaryB)
      .subscribe({
        next: (result) => {
          this.differingPositions = result.differingPositions;
          this.markedBinaryA = this.getSanitizedHTML(this.highlightDifferences(this.binaryA));
          this.markedBinaryB = this.getSanitizedHTML(this.highlightDifferences(this.binaryB));
        },
        error: (error) => {
          // Maneja el error devuelto por el backend
          this.errorMessage = error.error.error || "An unknown error occurred.";
        }
      });
  }

  private highlightDifferences(binary: string): string {
    return binary.split('').map((bit, index) => {
      if (this.differingPositions.includes(index)) {
        return `<span style="color:red;">${bit}</span>`;
      }
      return bit;
    }).join('');
  }
}
