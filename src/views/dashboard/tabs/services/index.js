import React, { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import ReactPaginate from "react-paginate";
import { AccommodationUnitsSlice, useGetAccommodationUnitsQuery } from "../../../../redux/rtkQuery/AccommodationUnits";
import { productsSlice, useGetProductsQuery } from "../../../../redux/rtkQuery/products";
import { servicesSlice, useGetServicesQuery } from "../../../../redux/rtkQuery/services";
import { toursSlice, useGetToursQuery } from "../../../../redux/rtkQuery/tours";

import { Cards } from "./Cards";
import PagesSpinner from "../../../../@core/components/spinner/Fallback-spinner";
import EmptyComponent from "../../../components/empty";
import { t } from "i18next";
import { Button, Spinner } from "reactstrap";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Services = () => {
    const navigate = useNavigate();

    const { t, i18n } = useTranslation(['global','myStoreProfile']);
    const dispatch = useDispatch();
    const firstRender = useRef(true);

    const userData = JSON.parse(localStorage.getItem("userData"));
    const type = userData?.service_provider_type;
    const id = userData?.service_provider_id;

    const [currentPage, setCurrentPage] = useState(0);
    const rowsPerPage = 2;

    // ** Handle pagination click
    const handlePageClick = (page) => setCurrentPage(page.selected);

    // ** Queries
    const queries = {
        1: useGetAccommodationUnitsQuery({ service_provider_id: id, page: currentPage + 1, per_page: rowsPerPage }),
        2: useGetServicesQuery({ service_provider_id: id, page: currentPage + 1, per_page: rowsPerPage }),
        3: useGetToursQuery({ service_provider_id: id, page: currentPage + 1, per_page: rowsPerPage }),
        4: useGetToursQuery({ service_provider_id: id, page: currentPage + 1, per_page: rowsPerPage }),
        5: useGetServicesQuery({ service_provider_id: id, page: currentPage + 1, per_page: rowsPerPage }),
        6: useGetProductsQuery({ service_provider_id: id, page: currentPage + 1, per_page: rowsPerPage }),
        7: useGetProductsQuery({ service_provider_id: id, page: currentPage + 1, per_page: rowsPerPage }),
        8: useGetProductsQuery({ service_provider_id: id, page: currentPage + 1, per_page: rowsPerPage }),
    };

    useEffect(() => {
        if (!firstRender.current) {
            switch (type) {
                case 1:
                    dispatch(AccommodationUnitsSlice.util.invalidateTags(['AccommodationUnits']));
                    break;
                case 2:
                case 5:
                    dispatch(servicesSlice.util.invalidateTags(['Services']));
                    break;
                case 3:
                case 4:
                    dispatch(toursSlice.util.invalidateTags(['Tours']));
                    break;
                case 6:
                case 7:
                case 8:
                    dispatch(productsSlice.util.invalidateTags(['Products']));
                    break;
                default:
                    break;
            }
        } else {
            firstRender.current = false;
        }
    }, [i18n.language, dispatch, type]);

    const typeMap = {
        1: "unit",
        2: "service",
        3: "tour",
        4: "tour",
        5: "service",
        6: "product",
        7: "product",
        8: "product",
    };

    const routeMap = {
        1: "/accommodationUnits",
        2: "/services",
        3: "/tours",
        4: "/tours",
        5: "/services",
        6: "/products",
        7: "/products",
        8: "/products",
    };

    const titleMap = {
        1: t("Our Accommodation Units", { ns: 'myStoreProfile' }),
        2: t("Our Services", { ns: 'myStoreProfile' }),
        3: t("Our Tours", { ns: 'myStoreProfile' }),
        4: t("Our Tours", { ns: 'myStoreProfile' }),
        5: t("Our Services", { ns: 'myStoreProfile' }),
        6: t("Our Products", { ns: 'myStoreProfile' }),
        7: t("Our Products", { ns: 'myStoreProfile' }),
        8: t("Our Products", { ns: 'myStoreProfile' }),
    };

    const query = queries[type];
    const cardType = typeMap[type];
    const seeAllRoute = routeMap[type];
    const title = titleMap[type];

    if (query.isLoading) return <div className="py-5 text-center">
        <Spinner type='grow' color="primary"/>
    </div>;

    if (query.isError) return <EmptyComponent
        type='error'
        title={t('Error')}
        body={t('Something went wrong while fetching Products.')}
    />;

    if (!query.data?.data?.length) return <EmptyComponent
        type='empty'
        title={t('No Data')}
        body={t('No data added')}
    />;

    const response = query.data;
    const items = response.data;

    // ** Custom Pagination
    const CustomPagination = () => {
        if (!response?.pagination_data) return null;

        const { total, per_page } = response.pagination_data;
        const pageCount = Math.ceil(total / per_page);

        if (pageCount === 0) return null;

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
                containerClassName='pagination react-paginate pagination-sm justify-content-center'
            />
        );
    };

    return (
        <div>
            <div className="d-flex justify-content-md-between align-items-center justify-content-end mb-2">
                <h4 className="d-md-flex d-none">{title}</h4>
                <Button
                    color="primary"
                    className="d-flex gap-1 align-items-center"
                    onClick={() => navigate(seeAllRoute)}
                >
                    <span>{t('See All')}</span>
                </Button>

            </div>
            <Cards data={items} type={cardType} />

            <div className="d-flex justify-content-center">
                <CustomPagination />
            </div>
        </div>
    );
};

export default Services;
