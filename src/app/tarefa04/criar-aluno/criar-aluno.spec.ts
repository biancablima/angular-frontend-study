import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CriarAluno } from './criar-aluno';

describe('CriarAluno', () => {
  let component: CriarAluno;
  let fixture: ComponentFixture<CriarAluno>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CriarAluno],
    }).compileComponents();

    fixture = TestBed.createComponent(CriarAluno);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
