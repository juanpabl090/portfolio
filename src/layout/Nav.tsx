import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { useTheme } from "@/context/ThemeContext/ThemeProvider";
import {
  Code,
  Download,
  FolderGit2,
  House,
  Mail,
  Menu,
  Moon,
  Sun,
  UserRound,
  Zap,
  type LucideProps,
} from "lucide-react";
import { useState } from "react";
interface NavElements {
  label: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
}

const NavElementsList: NavElements[] = [
  { label: "Home", icon: House },
  { label: "About", icon: UserRound },
  { label: "Skills", icon: Zap },
  { label: "Projects", icon: FolderGit2 },
  { label: "Contact", icon: Mail },
];

export default function Nav() {
  const { setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [ActiveItem, setActiveItem] = useState<string>("");

  const handlePage = (label: string) => {
    setActiveItem(label);
  };

  return (
    <nav className="sticky bg-background z-20 top-0 inset-s-0 border-b border-default w-full">
      <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-2">
        <a
          href="https://flowbite.com/"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <Code />
          <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">
            <h1 className="text-2xl">Portfolio</h1>
          </span>
        </a>
        <div className="inline-flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon">
                <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTheme("light")}>
                Light
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("dark")}>
                Dark
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("system")}>
                System
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button type="button" variant="outline" size="default">
            <Download />
            <span>
              <p>cv</p>
            </span>
          </Button>
          <Button
            type="button"
            className="md:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label="Open main menu"
          >
            <span className="sr-only">Open main menu</span>
            <Menu />
          </Button>
        </div>
        <div className="flex-col hidden items-center justify-between w-full md:flex md:w-auto md:order-1">
          <ul className="flex font-medium md:p-0 mt-4 border border-default rounded-base  md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
            {NavElementsList.map(({ icon: Icon, label }, index) => {
              return (
                <li
                  key={index}
                  onClick={() => handlePage(label)}
                  className={`flex flex-row gap-2 rounded-sm hover:text-primary p-2 ${
                    ActiveItem === label ? `text-primary` : ``
                  }`}
                >
                  <Icon />
                  <span>{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      {isOpen && (
        <div className="flex md:hidden backdrop-blur-xs rounded-xl bg-white/5 shadow-lg ring-1 ring-black/5 mx-4 left-0 right-0 p-2 justify-baseline absolute">
          <NavigationMenu>
            <NavigationMenuList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 justify-baseline p-2 rounded-base rounded-4xl items-start">
              {NavElementsList.map(({ icon: Icon, label }, index) => {
                return (
                  <NavigationMenuItem
                    key={index}
                    onClick={() => handlePage(label)}
                  >
                    <span
                      className={`flex items-center gap-2 py-2 px-3 rounded-md cursor-pointer ${
                        ActiveItem === label ? "text-primary" : ""
                      }`}
                    >
                      <Icon /> {label}
                    </span>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      )}
    </nav>
  );
}