import {
  Table,
  Input,
  Space,
  Tooltip,
  Select,
  Pagination,
} from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { Navigate } from "../../Navigate";
import { useState } from "react";
import AddAdministrator from "./AddAdministrator";
import EditAdministrator from "./EditAdministrator";
import { FiEdit2 } from "react-icons/fi";
import {
  useGetAllAdminAccessQuery,
} from "../redux/api/manageApi";
import useDebounce from "../../hooks/useDebounce";
import DeleteAdminModal from "../../components/modal/DeleteAdminModal";
import placeholder_img from '../../assets/placeholder_img.png';

const { Option } = Select;

const Administrator = () => {
  const [openAddModal, setOpenAddModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const { searchTerm } = useDebounce({ searchQuery, setCurrentPage });
  const {
    data: adminData,
    isLoading,
    isFetching,
  } = useGetAllAdminAccessQuery({
    searchTerm,
    page: currentPage,
    limit: pageSize,
  });
  const [selectedUser, setSelectedUser] = useState(null);
  const handleEdit = (record) => {
    setSelectedUser(record);
    setEditModal(true);
  };

  const meta = adminData?.meta || {};
  console.log(adminData?.data)
  
  const handlePageChange = (page) => setCurrentPage(page);
  const columns = [
    {
      title: "SL no.",
      dataIndex: "sl",
      key: "sl",
      render: (_, __, index) => {
        return Number(index + 1) + (meta?.page - 1) * pageSize;
      },
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <div className="flex items-center gap-2">
          <img
            src={record.avatar}
            alt="avatar"
            className="w-8 h-8 rounded-full object-cover"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = placeholder_img;
            }}
          />
          <span>{text}</span>
        </div>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
    },
    {
      title: "Has Access To",
      dataIndex: "access",
      key: "access",
      render: (accesses) => (
        <Select mode="multiple" value={accesses} style={{ width: 200 }}>
          {accesses.map((acc) => (
            <Option key={acc} value={acc}>
              {acc}
            </Option>
          ))}
        </Select>
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <Tooltip title="Edit">
            <button
              onClick={() => handleEdit(record)}
              className="bg-[#D17C51] p-2 rounded text-xl text-white"
            >
              <FiEdit2 />
            </button>
          </Tooltip>
          <Tooltip title="Delete">
            <DeleteAdminModal userId={record.key}/>
          </Tooltip>
        </Space>
      ),
    },
  ];

  // ✅ Data mapping from API
  const data =
    adminData?.data?.map((admin, index) => ({
      key: admin.adminId,
      sl: index + 1,
      name: admin.adminName,
      avatar: admin?.adminImage || placeholder_img,
      email: admin.adminEmail,
      role: admin.role,
      access:
        admin.accesses?.length > 0
          ? admin.accesses.map((a) => a.function)
          : ["Super Admin"],
    })) || [];

  return (
    <div className="bg-white p-3 h-[87vh]">
      {/* Header with search */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <Navigate title={"Administrator"} />
        </div>

        <div className="flex gap-2">
          <div>
            <Input
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              prefix={<SearchOutlined />}
              className="w-64 h-10 px-4 py-2 rounded-lg bg-white"
              style={{ paddingTop: "2px" }}
            />
          </div>
          {/* Add Admin Button */}
          <button
            className="bg-[#D17C51] w-60 py-2 px-5 text-white rounded mb-4 cursor-pointer"
            onClick={() => setOpenAddModal(true)}
          >
            + Add Administrator
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md overflow-hidden">
        <Table
          columns={columns}
          dataSource={data}
          loading={isLoading || isFetching}
          pagination={false}
          rowClassName="border-b border-gray-200"
          scroll={{ x: 500 }}
        />
      </div>

      {meta?.totalPages > 1 && (
        <div className="mt-4 flex justify-center">
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={adminData?.meta?.total || 0}
            onChange={handlePageChange}
            showSizeChanger={false}
          />
        </div>
      )}

      {/* Modals */}
      <AddAdministrator
        setOpenAddModal={setOpenAddModal}
        openAddModal={openAddModal}
      />
      <EditAdministrator
        editModal={editModal}
        setEditModal={setEditModal}
        selectedUser={selectedUser}
      />
    </div>
  );
};

export default Administrator;
