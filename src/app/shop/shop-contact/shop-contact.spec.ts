import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopContact } from './shop-contact';

describe('ShopContact', () => {
  let component: ShopContact;
  let fixture: ComponentFixture<ShopContact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopContact]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShopContact);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
