import {
    LayoutDashboard,
    Mail,
    Send,
    BarChart3,
    FileText,
    Settings,
    LogOut,
  } from 'lucide-react';
  
  import {
    NavLink,
  } from 'react-router';
  
  const links = [
    {
      label:
        'Dashboard',
      to:
        '/admin',
      icon:
        LayoutDashboard,
    },
    {
      label:
        'Newsletter',
      to:
        '/admin/newsletter',
      icon:
        Mail,
    },
    {
      label:
        'Campaigns',
      to:
        '/admin/campaigns',
      icon:
        Send,
    },
    {
        label:
          'Templates',
        to:
          '/admin/templates',
        icon:
          Send,
      },
    {
      label:
        'Blogs',
      to:
        '/admin/blogs',
      icon:
        FileText,
    },
    {
      label:
        'Analytics',
      to:
        '/admin/analytics',
      icon:
        BarChart3,
    },
    {
      label:
        'Settings',
      to:
        '/admin/settings',
      icon:
        Settings,
    },
  ];
  
  export function AdminSidebar() {
    return (
      <aside className="w-72 shrink-0 border-r bg-background">
        <div className="p-6">
          <h2 className="font-semibold text-xl">
            Bleu Amoure
          </h2>
  
          <p className="text-sm text-muted-foreground">
            Admin
          </p>
        </div>
  
        <nav className="px-3">
          {links.map(
            (link) => {
              const Icon =
                link.icon;
  
              return (
                <NavLink
                  key={
                    link.to
                  }
                  to={
                    link.to
                  }
                  end={
                    link.to ===
                    '/admin'
                  }
                  className={(
                    {
                      isActive,
                    },
                  ) =>
                    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm mb-1 ${
                      isActive
                        ? 'bg-muted'
                        : ''
                    }`
                  }
                >
                  <Icon
                    size={
                      18
                    }
                  />
  
                  {
                    link.label
                  }
                </NavLink>
              );
            },
          )}
  
          <NavLink
            to="/admin/logout"
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm mt-6 text-red-500"
          >
            <LogOut
              size={18}
            />
  
            Logout
          </NavLink>
        </nav>
      </aside>
    );
  }