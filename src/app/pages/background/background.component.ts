import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { debounceTime, Subscription } from 'rxjs';
import { FichaService } from '../../services/ficha.service';
import { Ficha } from '../../models/ficha';
@Component({
  selector: 'app-background',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './background.component.html',
  styleUrls: ['./background.component.css']
})
export class BackgroundComponent implements OnInit , OnDestroy {

  form!: FormGroup;
  formSub!: Subscription;
  updateSub!: Subscription;

  carregandoFormulario = false;

  constructor(private fb:FormBuilder , private fichaService:FichaService){};

  ngOnInit(){
  
      this.iniciarFormulario();
      this.atualizarFicha();
      
  };
    
  ngOnDestroy(): void {
      this.formSub?.unsubscribe();
      this.updateSub?.unsubscribe();
  }
  
  iniciarFormulario(){
      this.form = this.fb.group({
      background: this.fb.group({
        aparencia: this.fb.group({
          idade:[null],
          sexo:[null],
          aparenciaGeral:[""],
  }),
        historia:[""],
        traumas:[""],
    })
    })
  
      this.formSub = this.form.valueChanges
        .pipe(debounceTime(300))
        .subscribe(valor => {
          if (this.carregandoFormulario) {
            return;
          }
          this.fichaService.updateFicha(valor);
        });
  }
  
  atualizarFicha(){
      this.updateSub = this.fichaService.ficha$.subscribe(ficha => {
        this.carregandoFormulario = true;
        this.atualizarFormulario(ficha);
        this.carregandoFormulario = false;
      });
  }
  
  atualizarFormulario(ficha: Ficha){
      this.form.patchValue(ficha, {
        emitEvent: false
      })
  }
}
