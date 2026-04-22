"use client";
import Breadcrumb from "@/component/global/Breadcrumb";
import ProductListTable from "../order_product/ProductListTable";
import { useRouter } from "next/navigation";
import Categories from "./Categories";
import useAdminGetData from "@/hooks/AdminHooks/useAdminGetData";
import { useState } from "react";
import ProductDetails from "./ProductDetails";
import AdminPagination from "../../_AdminComponent/adminLayout/AdminPagination";
import NoData from "../../_AdminComponent/adminLayout/nodata/NoData";
import MainLoader from "@/component/global/MainLoader";
import ProductCard from "./ProductCard";
import { FaFilter } from "react-icons/fa";
import toast from "react-hot-toast";
import { handelToggle } from "@/apis/extraApis/HandelToggleApi";
import UpadteProductModel from "./UpadteProduct";

const Page = () => {
  const router = useRouter();

  const [filter, setFilter] = useState(false);
  const [categoryId, setCategoryId] = useState(0);
  const [selectedItem, setSelectedItem] = useState(0);
  const [productData, setProductData] = useState({});
  const [productItem, setProductItem] = useState({});
  const [updateProductModal, setUpdateProductModal] = useState(false);

  const { allData: categoryData } = useAdminGetData({
    URL: "admin_hub/device-category/",
    payload: {
      page_size: 100,
      page_number: 1,
    },
  });

  const {
    fullResponse: productList,
    loading: tableLoader,
    setpage_number: setPageNumber,
    page_number: pageNumber,
    total_items: totalcount,
    total_pages: totalPages,
    dataSize: dataLength,
    setFullResponse: setFullResponse,
  } = useAdminGetData({
    URL: "admin_hub/device-product/",
    payload: {
      product_category: categoryId,
    },
    refresh: categoryId,
  });

  const handleVisibilityToggle = async (id: number) => {
    const response = await handelToggle({
      id: String(id),
      url: "admin_hub/device-product/",
      idKey: "product_id",
    });

    if (response?.st === true) {
      setFullResponse((prevData: { data: { results: [] } }) => {
        // Make sure prevData.data.results exists before mapping
        if (!prevData?.data?.results) return prevData;

        return {
          ...prevData,
          data: {
            ...prevData.data,
            results: prevData.data.results.map(
              (item: { dp_id: number; is_deactive: boolean }) =>
                Number(item.dp_id) === Number(id)
                  ? { ...item, is_deactive: !item.is_deactive }
                  : item
            ),
          },
        };
      });
    } else {
      toast.error(`${response?.msg}`);
    }
  };

  const handleEditClick = (item: {
    dp_id: string;
    price: string;
    stock_quantity: string;
  }) => {
    setProductItem(item);
    setUpdateProductModal(true);
  };

  return (
    <>
      {updateProductModal && (
        <UpadteProductModel
          modal={updateProductModal}
          setModal={setUpdateProductModal}
          productData={
            productItem as unknown as {
              dp_id: string;
              price: string;
              stock_quantity: string;
            }
          }
        />
      )}
      <div className="w-full h-full">
        <Breadcrumb
          firstLink="device booking"
          mainLink="product list"
          title="product list"
          createBtn={true}
          createBtnTitle="+ add"
          CreateModel={() => router.push("./product/create_products")}
        />

        <div className="border-b border-grayBorder w-full bg-white  xl:hidden flex justify-between items-center">
          <div className="flex justify-between w-full px-2 py-2">
            <button
              type="button"
              className="button"
              onClick={() => {
                setFilter(!filter);
              }}
            >
              <FaFilter />
            </button>
            {filter && (
              <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-start items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700">
                <Categories
                  filter={filter}
                  setFilter={setFilter}
                  categoryData={categoryData}
                  setCategoryId={setCategoryId}
                  categoryId={categoryId}
                />
              </div>
            )}
          </div>
        </div>

        <div className="overflow-auto h-[calc(100%-38px)] md:h-[calc(100%-59px)] relative horizontal-scroll">
          <div className="grid grid-cols-12 h-full ">
            {/* <div className="col-span-full md:col-span-5 lg:col-span-4 xl:col-span-3 md:h-full md:overflow-auto">
            <form className="h-full overflow-auto horizontal-scroll relative w-full border-t md:border-t-0 md:border-e border-lineColor"> */}
            <div className="col-span-full lg:col-span-4 xl:col-span-2 hidden xl:block">
              <div className="h-full">
                <Categories
                  categoryData={categoryData as unknown as []}
                  filter={filter}
                  setFilter={setFilter}
                  categoryId={categoryId}
                  setCategoryId={setCategoryId}
                />
              </div>
            </div>
            {/* </form>
          </div> */}
            <div
              className={`col-span-full h-[calc(100%-50px)] xl:h-full overflow-hidden ${
                selectedItem > 0 ? "xl:col-span-7" : "xl:col-span-10"
              } `}
            >
              {tableLoader ? (
                <MainLoader />
              ) : (
                <>
                  {" "}
                  <div className="w-full relative h-[calc(100%-45px)] overflow-auto horizontalScroll">
                    <div className=" h-full  w-full p-3 relative">
                      {(productList as unknown as { data: { results: [] } })
                        ?.data?.results.length > 0 ? (
                        <div
                          className={`grid grid-cols-1   md:grid-cols-3 gap-x-4 ${
                            selectedItem > 0
                              ? "lg:grid-cols-3"
                              : "lg:grid-cols-4"
                          } `}
                        >
                          <>
                            {(
                              productList as unknown as {
                                data: { results: [] };
                              }
                            )?.data?.results?.map(
                              (
                                item: {
                                  name: string;
                                  model_name: string;
                                  price: string;
                                  product_image_url: string;
                                  dp_id: number;
                                  is_deactive: boolean;
                                },
                                index: number
                              ) => (
                                <>
                                  <ProductCard
                                    key={index}
                                    brandName={item.name}
                                    modalName={item.model_name}
                                    price={item.price}
                                    productImage={item?.product_image_url}
                                    handleClick={() => {
                                      setSelectedItem(item?.dp_id);
                                      setProductData(item);
                                    }}
                                    isDeactive={item.is_deactive}
                                    handleVisibilityToggle={() => {
                                      handleVisibilityToggle(item?.dp_id);
                                    }}
                                    handleEditClick={() => {
                                      handleEditClick(
                                        item as unknown as {
                                          dp_id: string;
                                          price: string;
                                          stock_quantity: string;
                                        }
                                      );
                                      setSelectedItem(0);
                                    }}
                                  />
                                </>
                              )
                            )}
                          </>
                        </div>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <NoData />
                        </div>
                      )}
                    </div>
                  </div>
                  <AdminPagination
                    page_size={dataLength}
                    totalcount={totalcount}
                    totalPages={totalPages}
                    pageNumber={pageNumber}
                    setPageNumber={setPageNumber}
                  />
                </>
              )}
            </div>

            <div
              className={`col-span-full xl:col-span-3 w-full border-l border-grayBorder overflow-auto horizontalScroll ${
                selectedItem > 0 ? "" : "hidden"
              }`}
            >
              <ProductDetails
                productData={
                  productData as unknown as {
                    product_image_url: string;
                    brand_name: string;
                    model_name: string;
                    price: string;
                    description: string;
                    category_name: string;
                    stock_quantity: number;
                    serial_numbers: string;
                    product_category: string;
                    dp_id: number;
                  }
                }
                setSelectedItem={setSelectedItem}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
{
  /* <div className="col-span-full md:col-span-7 lg:col-span-8 xl:col-span-9 md:h-full md:overflow-auto">
            <ProductListTable />
          </div> */
}
