import { Component } from '@angular/core';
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
    '00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
    '11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111',
    '10101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010',
    '11001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100',
    '00110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011001100110011'
  ];

  constructor(private sanitizer: DomSanitizer) { }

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
    this.errorMessage = ''; 
    this.successMessage = ''; // Reinicia el mensaje de éxito
  
    // Validaciones de longitud
    if (this.binaryA.length !== 128) {
      this.errorMessage = `Binary A has ${this.binaryA.length} bits instead of 128.`;
      return;
    }
  
    if (this.binaryB.length !== 128) {
      this.errorMessage = `Binary B has ${this.binaryB.length} bits instead of 128.`;
      return;
    }
  
    // Validación de caracteres binarios
    const binaryPattern = /^[01]+$/;
    if (!binaryPattern.test(this.binaryA)) {
      this.errorMessage = 'Binary A contains invalid characters. Only 0 and 1 are allowed.';
      return;
    }
  
    if (!binaryPattern.test(this.binaryB)) {
      this.errorMessage = 'Binary B contains invalid characters. Only 0 and 1 are allowed.';
      return;
    }
  
    // Resetear las diferencias
    this.differingPositions = [];
  
    // Comparar los binarios y encontrar las posiciones donde difieren
    for (let i = 0; i < 128; i++) {
      if (this.binaryA.charAt(i) !== this.binaryB.charAt(i)) {
        this.differingPositions.push(i);
      }
    }
  
    // Mostrar mensaje si no hay diferencias
    if (this.differingPositions.length === 0) {
      this.successMessage = 'No differences found between the binaries.';
      this.markedBinaryA = this.getSanitizedHTML(this.formatBinary(this.binaryA));
      this.markedBinaryB = this.getSanitizedHTML(this.formatBinary(this.binaryB));
    } else {
      this.markedBinaryA = this.getSanitizedHTML(this.highlightDifferences(this.binaryA));
      this.markedBinaryB = this.getSanitizedHTML(this.highlightDifferences(this.binaryB));
    }
  }

  // Método para resaltar las diferencias
  private highlightDifferences(binary: string): string {
    return binary.split('').map((bit, index) => {
      if (this.differingPositions.includes(index)) {
        return `<span style="color:red;">${bit}</span>`;
      }
      return bit;
    }).join('');
  }
}
