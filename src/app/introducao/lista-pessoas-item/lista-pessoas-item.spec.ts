import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaPessoasItem } from './lista-pessoas-item';

describe('ListaPessoasItem', () => {
  let component: ListaPessoasItem;
  let fixture: ComponentFixture<ListaPessoasItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaPessoasItem],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaPessoasItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
