import { Component, OnInit, ViewChild } from '@angular/core';
import {MatDialog, MAT_DIALOG_DATA} from '@angular/material/dialog';
import { DialogComponent } from './dialog/dialog.component';
import { ApiService } from './services/api.service';
import {MatPaginator} from '@angular/material/paginator';
import {MatTableDataSource} from '@angular/material/table';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'crudJson-1';
  displayedColumns: string[] = ['productName', 'category','date','freshness', 'price', 'comment', 'action'];
  dataSource = new MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private dialog : MatDialog, private api: ApiService){

  }
  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    this.getAllProducts();
  }
  openDialog() {
    this.dialog.open(DialogComponent, {
      width: '40%',
      height:"600px"
    }).afterClosed().subscribe(val=>{
        this.getAllProducts();
    })
  }

  getAllProducts(){
    this.api.getProuct().subscribe({
        next:(res)=>{
          console.log(res);
          this.dataSource = new MatTableDataSource(res);
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort
        },
        error:()=>{
          alert("Error while Fetching the Records!!")
        }
    })
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  editProduct(element: any){
    this.dialog.open(DialogComponent,{
      width:'40%',
      data:element
    }).afterClosed().subscribe(val=>{
        this.getAllProducts();
    })// from line #67 .afterClosed() to till used for autorefreshing when do save or edit
    console.log(element)
  }

  deleteProduct(id:number){
    this.api.deleteProduct(id)
      .subscribe({
        next:(res)=>{
          alert("Product deleted sucessfully")
          this.getAllProducts();
        },
        error:()=>{
          alert("Error While Deleting!!")
        }
      })
  }

}
