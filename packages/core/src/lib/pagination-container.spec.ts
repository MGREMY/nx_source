import { paginationContainer } from './pagination-container';

import { PaginationRequest, PaginationResponse } from '@mgremy/core/models';

import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';

type Item = { id: string; name: string };

const emptyPage: PaginationResponse<Item> = {
  pageNumber: 1,
  pageSize: 10,
  hasNextPage: false,
  hasPreviousPage: false,
  totalPages: 0,
  data: [],
};

function setup() {
  const stream = vi.fn<
    (options: { params: PaginationRequest<Item> }) => Observable<PaginationResponse<Item>>
  >(() => of(emptyPage));
  const container = TestBed.runInInjectionContext(() => paginationContainer<Item>({ stream }));

  return { container, stream };
}

describe('PaginationContainer', () => {
  it('does not request anything while the page is not set', async () => {
    const { stream } = setup();

    await TestBed.inject(ApplicationRef).whenStable();

    expect(stream).not.toHaveBeenCalled();
  });

  it('requests the page with its sort and filters', async () => {
    const { container, stream } = setup();

    container.pageNumber.set(2);
    container.pageSize.set(15);
    container.onSortChange('name');
    await TestBed.inject(ApplicationRef).whenStable();

    expect(stream).toHaveBeenLastCalledWith(
      expect.objectContaining({
        params: {
          pageNumber: 2,
          pageSize: 15,
          sortRequests: [{ propertyName: 'name', isDescending: false }],
          filterRequests: [],
        },
      })
    );
  });

  it('cycles the sort of a property: none -> ascending -> descending -> none', () => {
    const { container } = setup();

    container.onSortChange('name');
    expect(container.sortRequest()['name']).toBe(false);

    container.onSortChange('name');
    expect(container.sortRequest()['name']).toBe(true);

    container.onSortChange('name');
    expect(container.sortRequest()['name']).toBeUndefined();
  });
});
