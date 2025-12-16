import React, { Fragment, useState, useEffect } from 'react'
import Breadcrumbs from '@components/breadcrumbs'
import { Col, Row, Button, Input, InputGroup, InputGroupText, Spinner } from 'reactstrap'
import Cards from './Cards'
import { useTranslation } from 'react-i18next'
import AddModal from './AddModal'
import EmptyComponent from '../components/empty'
import { useGetServicesQuery } from '../../redux/rtkQuery/services'
import ReactPaginate from 'react-paginate'
import PagesSpinner from '../../@core/components/spinner/Fallback-spinner'
import { PlusCircle, Search } from 'react-feather'

const Services = () => {
    const { t } = useTranslation()

    const userData = JSON.parse(localStorage.getItem("userData"))
    const serviceProviderId = userData?.service_provider_id

    const [search, setSearch] = useState('')
    const [modalOpen, setModalOpen] = useState(false)
    const [currentPage, setCurrentPage] = useState(0)
    const rowsPerPage = 10

    const toggleModal = () => setModalOpen(!modalOpen)

    const { data, error, isLoading, isFetching, isError } = useGetServicesQuery({
        per_page: rowsPerPage,
        page: currentPage + 1,
        service_provider_id: serviceProviderId,
        search,
    })

    const handlePageClick = (page) => setCurrentPage(page.selected)

    const CustomPagination = () => {
        if (!data?.pagination_data) return null

        const { total, per_page } = data.pagination_data
        const pageCount = Math.ceil(total / per_page)

        if (pageCount === 0) return null

        return (
            <ReactPaginate
                previousLabel=''
                nextLabel=''
                forcePage={currentPage}
                onPageChange={handlePageClick}
                pageCount={pageCount}
                breakLabel='...'
                pageRangeDisplayed={2}
                marginPagesDisplayed={2}
                activeClassName='active'
                pageClassName='page-item'
                nextLinkClassName='page-link'
                nextClassName='page-item next'
                previousClassName='page-item prev'
                previousLinkClassName='page-link'
                pageLinkClassName='page-link'
                breakClassName='page-item'
                breakLinkClassName='page-link'
                containerClassName='pagination react-paginate pagination-sm justify-content-center mt-3'
            />
        )
    }

    useEffect(() => {
        setCurrentPage(0)
    }, [search])

    let emptyTitle = '';
    let emptyBody = '';

    if (!data?.data?.length) {
        if (!!search) {
            emptyTitle = t('No Results');
            emptyBody = t('No Services match your search query', { ns: 'services' });
        } else {
            emptyTitle = t('No Data');
            emptyBody = t('No Services have been added yet', { ns: 'services' });
        }
    }

    return (
        <Fragment>
            <Breadcrumbs title={t('Services')} data={[{ title: t('Services') }]} />

            {isLoading && !data ? (
                <PagesSpinner />
            ) : (
                <Row>
                    <Col xs={12}>
                        <div className="d-flex flex-wrap justify-content-between align-items-stretch align-items-md-center gap-2 mb-3">
                            <Col xs='12' sm='7' md='6'>
                                <InputGroup size="lg">
                                    <InputGroupText>
                                        {(search && isFetching) ? <Spinner size="sm" type='grow' /> : <Search size={14} />}
                                    </InputGroupText>

                                    <Input
                                        placeholder={t('Search...')}
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />
                                </InputGroup>
                            </Col>

                            <Col xs='12' sm='4' lg='3' className='d-flex justify-content-end'>
                                <Button
                                    color="gradient-primary"
                                    className="d-flex gap-1 align-items-center justify-content-center"
                                    onClick={toggleModal}
                                    style={{ width: '100%' }}
                                >
                                    <span>{t('Add a new Service', { ns: 'services' })}</span>
                                    <PlusCircle size={20} />
                                </Button>
                            </Col>
                        </div>

                        {isError ? (
                            <EmptyComponent
                                type='error'
                                title={t('Error')}
                                body={t('Something went wrong while fetching Services.', { ns: 'services' })}
                            />
                        ) : data?.data.length === 0 ? (
                            <EmptyComponent
                                type='empty'
                                title={emptyTitle}
                                body={emptyBody}
                            />
                        ) : (
                            <div>
                                <Cards
                                    data={data?.data}
                                    isLoading={isLoading}
                                    error={error}
                                />
                                <div className='d-flex justify-content-center'>
                                    <CustomPagination />
                                </div>
                            </div>
                        )}
                    </Col>
                </Row>
            )}

            <AddModal modalOpen={modalOpen} toggleModal={toggleModal} />
        </Fragment>
    )
}

export default Services
