import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PessoaC } from './pessoa-c';

describe('PessoaC', () => {
  let component: PessoaC;
  let fixture: ComponentFixture<PessoaC>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PessoaC],
    }).compileComponents();

    fixture = TestBed.createComponent(PessoaC);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
