import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { log } from 'console';
import { MailService } from '../../Services/mail-service';


@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  form : FormGroup;

  constructor(private fb : FormBuilder, private send : MailService){

    this.form = this.fb.group({

      firstName : ['', [Validators.required]],
      lastName : ['', [Validators.required]],
      email : ['', [Validators.required, Validators.email]],
      subject : ['', [Validators.required]],
      message : ['', [Validators.required]]

    })

  }

  onSubmit() {
  if (this.form.invalid) {
    console.log('Form is invalid!');
    return;
  }

  this.send.sendMessage(this.form.value).subscribe({
    next: res => {
      console.log('Success:', res.message, res.success);
      this.form.reset(); 
    },
    error: err => {
      console.error('Backend error:', err);
      console.error('Error body:', err.error);
    }
  });
}

}
 