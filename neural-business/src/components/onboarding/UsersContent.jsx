import { useState } from 'react';
import iconSearch from '../../assets/icons/search.svg';
import iconPlus from '../../assets/icons/plus.svg';
import iconSort from '../../assets/icons/sort.svg';
import iconEdit from '../../assets/icons/edit.svg';
import iconTrash from '../../assets/icons/trash.svg';
import iconChevronLeft from '../../assets/icons/chevron-left.svg';
import iconChevronRight from '../../assets/icons/chevron-right.svg';
import { UserModal } from './UserModal';
import { CreateUserModal } from './CreateUserModal';

const mockUsers = [
  { id: 1, name: 'Nome do Usuário', isCurrentUser: true, email: 'exemploemail@gmail.com', permissions: ['Todos os acessos'], extraPermissions: 0, date: '21 set. 2025', avatar: '#c7b9da', cpf: '000.000.000-00' },
  { id: 2, name: 'Nome do Usuário', isCurrentUser: false, email: 'exemploemail@gmail.com', permissions: ['Assistente virtual'], extraPermissions: 5, date: '21 set. 2025', avatar: '#c7b9da', cpf: '000.000.000-00' },
  { id: 3, name: 'Nome do Usuário', isCurrentUser: false, email: 'exemploemail@gmail.com', permissions: ['Assistente virtual'], extraPermissions: 5, date: '21 set. 2025', avatar: '#c7b9da', cpf: '000.000.000-00' },
  { id: 4, name: 'Nome do Usuário', isCurrentUser: false, email: 'exemploemail@gmail.com', permissions: ['Assistente virtual'], extraPermissions: 5, date: '21 set. 2025', avatar: '#c7b9da', cpf: '000.000.000-00' },
  { id: 5, name: 'Nome do Usuário', isCurrentUser: false, email: 'exemploemail@gmail.com', permissions: ['Assistente virtual'], extraPermissions: 5, date: '21 set. 2025', avatar: '#c7b9da', cpf: '000.000.000-00' },
];

const Avatar = ({ color = '#c7b9da' }) => (
  <div
    className="w-[32px] h-[32px] rounded-full flex items-center justify-center text-[12px] font-semibold text-[#0e0d12]"
    style={{ backgroundColor: color }}
  >
    NU
  </div>
);

const PermissionTag = ({ label }) => (
  <div className="flex items-center justify-center px-[6px] py-[3px] bg-[#3e3d41] border border-[#565659] rounded-full">
    <span className="text-[#e7e7e7] text-[12px] font-medium leading-[18px]">{label}</span>
  </div>
);

const TableHeader = ({ label, width, center = false }) => (
  <div className={`flex items-center gap-[5px] ${width} ${center ? 'justify-center' : ''}`}>
    <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">{label}</span>
    {!center && (
      <img src={iconSort} alt="" className="w-[16px] h-[16px]" />
    )}
  </div>
);

const UserRow = ({ user, isLast, onRowClick, onEditClick, onDeleteClick }) => (
  <div
    className={`flex items-center justify-between px-[15px] py-[10px] cursor-pointer hover:bg-[rgba(38,37,42,0.4)] transition-colors ${!isLast ? 'border-b border-[#3e3d41]' : ''}`}
    onClick={() => onRowClick(user)}
  >
    {/* Usuário */}
    <div className="flex items-center gap-[10px] w-[223px]">
      <Avatar color={user.avatar} />
      <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px] w-[131px]">
        {user.name}{user.isCurrentUser ? ' (você)' : ''}
      </span>
    </div>

    {/* Email */}
    <span className="text-[#9f9ea0] text-[14px] font-medium leading-[20px]">
      {user.email}
    </span>

    {/* Permissões */}
    <div className="flex flex-wrap items-center gap-[5px] w-[156px]">
      {user.permissions.map((permission, index) => (
        <PermissionTag key={index} label={permission} />
      ))}
      {user.extraPermissions > 0 && (
        <span className="text-[#fcfcfc] text-[12px] font-medium leading-[18px] w-[15px]">
          +{user.extraPermissions}
        </span>
      )}
    </div>

    {/* Usuário desde */}
    <span className="text-[#9f9ea0] text-[14px] font-medium leading-[20px] w-[131px]">
      {user.date}
    </span>

    {/* Ações */}
    <div className={`flex items-center gap-[10px] ${user.isCurrentUser ? 'opacity-0' : ''}`}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onEditClick(user);
        }}
        className="flex items-center justify-center p-[8px] bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#26252a] transition-colors"
      >
        <img src={iconEdit} alt="Editar" className="w-[20px] h-[20px]" />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDeleteClick(user);
        }}
        className="flex items-center justify-center p-[8px] bg-[rgba(122,39,26,0.2)] rounded-[8px] cursor-pointer hover:bg-[rgba(122,39,26,0.3)] transition-colors border-none"
      >
        <img src={iconTrash} alt="Deletar" className="w-[20px] h-[20px]" style={{ color: '#f04438' }} />
      </button>
    </div>
  </div>
);

export const UsersContent = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState('list'); // 'list', 'view', 'create'
  const [selectedUser, setSelectedUser] = useState(null);
  const totalPages = 10;

  const handleAddUser = () => {
    setView('create');
  };

  const handleRowClick = (user) => {
    setSelectedUser(user);
    setView('view');
  };

  const handleEditClick = (user) => {
    setSelectedUser(user);
    setView('view');
  };

  const handleDeleteClick = (user) => {
    console.log('Delete user:', user.id);
  };

  const handleBack = () => {
    setView('list');
    setSelectedUser(null);
  };

  const handleSaveUser = (userData) => {
    console.log('Save user:', userData);
    setView('list');
    setSelectedUser(null);
  };

  const handleCancelCreate = () => {
    setView('list');
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  // View user modal
  if (view === 'view' && selectedUser) {
    return (
      <UserModal
        user={selectedUser}
        onBack={handleBack}
        onSave={handleSaveUser}
      />
    );
  }

  // Create user modal
  if (view === 'create') {
    return (
      <CreateUserModal
        onCancel={handleCancelCreate}
        onSave={handleSaveUser}
      />
    );
  }

  // User list view
  return (
    <div className="flex flex-col gap-[14px] w-full">
      {/* Header */}
      <div className="flex flex-col gap-[14px] items-start justify-center w-full">
        <span className="text-[#fcfcfc] text-[16px] font-medium leading-[24px]">
          Todos os usuários
        </span>

        {/* Search + Button */}
        <div className="flex gap-[14px] items-start w-full">
          {/* Search Input */}
          <div className="flex-1 flex items-center gap-[10px] px-[15px] py-[9px] bg-[#0e0d12] border-2 border-[#6a5acd] rounded-[8px]">
            <img src={iconSearch} alt="" className="w-[12px] h-[12px] opacity-60" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar..."
              className="flex-1 bg-transparent border-none outline-none text-[#fcfcfc] text-[14px] font-medium leading-[20px] placeholder:text-[rgba(255,255,255,0.6)]"
            />
          </div>

          {/* Add User Button */}
          <button
            onClick={handleAddUser}
            className="flex items-center gap-[8px] px-[14px] py-[8px] bg-[#6a5acd] rounded-[8px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none"
          >
            <img src={iconPlus} alt="" className="w-[20px] h-[20px] brightness-0 invert" />
            <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">
              Adicionar usuário
            </span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="flex flex-col border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
        {/* Table Header */}
        <div className="p-[5px]">
          <div className="flex items-center justify-between px-[20px] py-[10px] bg-[#26252a] rounded-[8px]">
            <TableHeader label="Usuário" width="w-[223px]" />
            <TableHeader label="Email" width="w-[172px]" />
            <TableHeader label="Permissões" width="w-[156px]" />
            <TableHeader label="Usuário desde" width="w-[131px]" />
            <div className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px] text-center w-[82px]">
              Ações
            </div>
          </div>
        </div>

        {/* Table Body */}
        <div className="flex flex-col gap-[10px] px-[10px] pb-[10px]">
          {mockUsers.map((user, index) => (
            <UserRow
              key={user.id}
              user={user}
              isLast={index === mockUsers.length - 1}
              onRowClick={handleRowClick}
              onEditClick={handleEditClick}
              onDeleteClick={handleDeleteClick}
            />
          ))}
        </div>

        {/* Pagination Footer */}
        <div className="flex items-center justify-between p-[10px] bg-[rgba(38,37,42,0.4)] border-t border-[#3e3d41]">
          <span className="text-[#b7b6b8] text-[14px] font-normal leading-[20px]">
            {currentPage} de {totalPages} páginas
          </span>
          <div className="flex items-start gap-[5px]">
            <button
              onClick={handlePrevPage}
              className="flex items-center justify-center p-[5px] bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#26252a] transition-colors"
            >
              <img src={iconChevronLeft} alt="Anterior" className="w-[20px] h-[20px] opacity-60" />
            </button>
            <button
              onClick={handleNextPage}
              className="flex items-center justify-center p-[5px] bg-[#0e0d12] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#26252a] transition-colors"
            >
              <img src={iconChevronRight} alt="Próximo" className="w-[20px] h-[20px] opacity-60" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsersContent;
