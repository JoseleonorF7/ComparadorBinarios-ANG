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
  successMessage: string = ''; // Mensaje para indicar que no hay diferencias

  // Predefinidos para los números binarios de 128 bits
  predefinedBinaries = [
    '00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000', // 32
    
    '11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111', // 32
    
    '10101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010', // 32
    
    '11001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100', // 32
    
    '00110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011'  // 32
];



  constructor(private binaryService: ComparatorService, private sanitizer: DomSanitizer) { }

  formatBinary(binary: string): string {
    return binary.match(/.{1,32}/g)?.join('<br/>') || binary;
  }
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
    console.log("enrroo")
    this.errorMessage = ''; 
    this.successMessage = ''; // Reinicia el mensaje de éxito
    
    const payload = {
      binaryA: this.binaryA,
      binaryB: this.binaryB
    };

    this.binaryService.compareBinaries(payload)
      .subscribe({
        next: (result) => {
          this.errorMessage = '';
          this.differingPositions = result.differingPositions;

          // Mostrar mensaje si no hay diferencias
          if (result.message) {
            this.successMessage = result.message;
          } else {
            this.markedBinaryA = this.getSanitizedHTML(this.highlightDifferences(this.binaryA));
            this.markedBinaryB = this.getSanitizedHTML(this.highlightDifferences(this.binaryB));
          }
        },
        error: (error) => {
          console.log("Error from backend:", error);
          this.errorMessage = Array.isArray(error.error.errors) ? error.error.errors.join(' | ') : (error.error.error || "An unknown error occurred.");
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
