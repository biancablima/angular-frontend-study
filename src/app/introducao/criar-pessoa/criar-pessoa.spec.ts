import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CriarPessoa } from './criar-pessoa';

describe('CriarPessoa', () => {
  let component: CriarPessoa;
  let fixture: ComponentFixture<CriarPessoa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CriarPessoa],
    }).compileComponents();

    fixture = TestBed.createComponent(CriarPessoa);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
