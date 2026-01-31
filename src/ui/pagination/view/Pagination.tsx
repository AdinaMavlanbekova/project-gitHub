import { useMemo, useCallback, useEffect, type FC } from 'react';
import { type IPaginationProps } from '../types/PaginationTypes';
import styles from './Pagination.module.scss';

export const Pagination: FC<IPaginationProps> = ({
  activePage,
  itemsPerPage,
  totalItemsCount,
  onChange,
}) => {
  const totalPages = Math.ceil(totalItemsCount / itemsPerPage);

  const handlePageChange = useCallback(
    (page: number) => {
      if (page < 1 || page > totalPages) return;
      onChange(page);
    },
    [onChange, totalPages]
  );

  const renderPageNumbers = useMemo(() => {
    if (totalPages < 1) return null;

    const PageButton: FC<{ page: number }> = ({ page }) => (
      <button
        key={`page-${page}`}
        onClick={() => handlePageChange(page)}
        className={`${styles.pageItem}${activePage === page ? ` ${styles.active}` : ''}`}
        aria-current={activePage === page ? 'page' : undefined}
        disabled={page === activePage}
      >
        {page}
      </button>
    );

    const pages: React.ReactNode[] = [<PageButton
      key='page-1'
      page={1}
                                      />];

    let start = Math.max(2, activePage - 1);
    let end = Math.min(totalPages - 1, activePage + 1);

    if (activePage <= 2) end = Math.min(3, totalPages);
    if (activePage >= totalPages - 1) start = Math.max(totalPages - 2, 2);

    if (start > 2) {
      pages.push(
        <span
          key='leftEllipsis'
          className={styles.pageItem}
        >...</span>
      );
    }

    for (let page = start; page <= end; page++) {
      if (page > 1 && page < totalPages) {
        pages.push(<PageButton
          key={`page-${page}`}
          page={page}
                   />);
      }
    }

    if (end < totalPages - 1) {
      pages.push(
        <span
          key='rightEllipsis'
          className={styles.pageItem}
        >...</span>
      );
    }

    if (totalPages > 1) {
      pages.push(<PageButton
        key={`page-${totalPages}`}
        page={totalPages}
                 />);
    }

    return pages;
  }, [activePage, totalPages, handlePageChange]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  if (totalItemsCount === 0 || totalPages <= 1) return null;

  return (
    <div
      className={styles.paginationContainer}
      role='navigation'
    >
      <button
        onClick={() => handlePageChange(activePage - 1)}
        disabled={activePage === 1}
        className={`${styles.navButton} ${styles.prevButton}`}
        aria-label='Previous page'
      />
      
      {renderPageNumbers}
      
      <button
        onClick={() => handlePageChange(activePage + 1)}
        disabled={activePage === totalPages}
        className={`${styles.navButton} ${styles.nextButton}`}
        aria-label='Next page'
      />
    </div>
  );
};